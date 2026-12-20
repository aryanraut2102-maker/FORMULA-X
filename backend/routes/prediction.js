const express = require("express");
const { spawn } = require("child_process");
const path = require("path");
const fs = require("fs");

const router = express.Router();

const projectRoot = path.resolve(__dirname, "../..");

// ========================================
// CROSS-PLATFORM PYTHON CONFIGURATION
// ========================================

const windowsPython = path.join(
    projectRoot,
    ".venv-ml",
    "Scripts",
    "python.exe"
);

const linuxPython = path.join(
    projectRoot,
    ".venv-ml",
    "bin",
    "python"
);

let pythonCommand;

if (process.env.PYTHON_PATH) {
    pythonCommand = process.env.PYTHON_PATH;
} else if (process.platform === "win32" && fs.existsSync(windowsPython)) {
    pythonCommand = windowsPython;
} else if (fs.existsSync(linuxPython)) {
    pythonCommand = linuxPython;
} else {
    pythonCommand = process.platform === "win32" ? "python" : "python3";
}

const predictionScript = path.join(
    projectRoot,
    "ml-engine",
    "src",
    "predict.py"
);

// ========================================
// HISTORY STORAGE
// ========================================

const historyDirectory = path.join(
    projectRoot,
    "backend",
    "data"
);

const historyPath = path.join(
    historyDirectory,
    "prediction_history.json"
);

if (!fs.existsSync(historyDirectory)) {
    fs.mkdirSync(historyDirectory, { recursive: true });
}

if (!fs.existsSync(historyPath)) {
    fs.writeFileSync(historyPath, "[]", "utf8");
}

// ========================================
// HISTORY FUNCTIONS
// ========================================

function readHistory() {
    try {
        const data = fs.readFileSync(historyPath, "utf8");
        const history = JSON.parse(data);

        return Array.isArray(history) ? history : [];
    } catch (error) {
        console.error("History read error:", error);
        return [];
    }
}

function saveHistory(history) {
    fs.writeFileSync(
        historyPath,
        JSON.stringify(history, null, 4),
        "utf8"
    );
}

// ========================================
// GET PREDICTION HISTORY
// ========================================

router.get("/history", (req, res) => {
    try {
        const history = readHistory();

        return res.json({
            success: true,
            total: history.length,
            data: history
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Unable to load prediction history."
        });
    }
});

// ========================================
// CLEAR PREDICTION HISTORY
// ========================================

router.delete("/history", (req, res) => {
    try {
        saveHistory([]);

        return res.json({
            success: true,
            message: "Prediction history cleared successfully."
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Unable to clear prediction history."
        });
    }
});

// ========================================
// EVALUATE PREDICTION
// ========================================

router.post("/:id/evaluate", (req, res) => {
    try {
        const { actual_position } = req.body;
        const actualPosition = Number(actual_position);

        if (
            !Number.isInteger(actualPosition) ||
            actualPosition < 1
        ) {
            return res.status(400).json({
                success: false,
                message: "Actual position must be a positive integer."
            });
        }

        const history = readHistory();

        const index = history.findIndex(
            item => item.id === req.params.id
        );

        if (index === -1) {
            return res.status(404).json({
                success: false,
                message: "Prediction record not found."
            });
        }

        const predictedPosition = Number(
            history[index].prediction.predicted_position
        );

        if (!Number.isFinite(predictedPosition)) {
            return res.status(400).json({
                success: false,
                message: "Invalid predicted position."
            });
        }

        const error = Math.abs(
            predictedPosition - actualPosition
        );

        const evaluation = {
            actual_position: actualPosition,
            predicted_position: predictedPosition,
            absolute_error: Number(error.toFixed(2)),
            exact_prediction: Math.round(predictedPosition) === actualPosition,
            evaluated_at: new Date().toISOString()
        };

        history[index].evaluation = evaluation;

        saveHistory(history);

        return res.json({
            success: true,
            message: "Prediction evaluated successfully.",
            data: history[index]
        });

    } catch (error) {
        console.error("Evaluation error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to evaluate prediction."
        });
    }
});

// ========================================
// GET EVALUATION SUMMARY
// ========================================

router.get("/evaluations", (req, res) => {
    try {
        const history = readHistory();

        const evaluated = history.filter(
            item => item.evaluation
        );

        const total = evaluated.length;

        const exactPredictions = evaluated.filter(
            item => item.evaluation.exact_prediction
        ).length;

        const totalError = evaluated.reduce(
            (sum, item) =>
                sum + item.evaluation.absolute_error,
            0
        );

        const averageError = total > 0
            ? totalError / total
            : 0;

        return res.json({
            success: true,
            summary: {
                total_evaluated: total,
                exact_predictions: exactPredictions,
                average_error: Number(averageError.toFixed(2)),
                exact_prediction_rate: total > 0
                    ? Number(
                        ((exactPredictions / total) * 100).toFixed(2)
                    )
                    : 0
            },
            data: evaluated
        });

    } catch (error) {
        console.error("Evaluation summary error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to load evaluation results."
        });
    }
});

// ========================================
// CREATE NEW PREDICTION
// ========================================

router.post("/", (req, res) => {

    const {
        season,
        round,
        grid_position,
        driver_id,
        constructor,
        circuit,
        country
    } = req.body;

    if (
        season === undefined ||
        round === undefined ||
        grid_position === undefined ||
        !driver_id ||
        !constructor ||
        !circuit ||
        !country
    ) {
        return res.status(400).json({
            success: false,
            message: "All prediction fields are required."
        });
    }

    if (!fs.existsSync(predictionScript)) {
        return res.status(500).json({
            success: false,
            message: "ML prediction script not found on server."
        });
    }

    const input = {
        season,
        round,
        grid_position,
        driver_id,
        constructor,
        circuit,
        country
    };

    const python = spawn(
        pythonCommand,
        [predictionScript],
        {
            cwd: projectRoot,
            env: process.env
        }
    );

    let output = "";
    let errorOutput = "";
    let responded = false;

    const timeout = setTimeout(() => {
        if (!responded) {
            responded = true;
            python.kill();

            return res.status(504).json({
                success: false,
                message: "ML prediction timed out."
            });
        }
    }, 30000);

    python.stdout.on("data", (data) => {
        output += data.toString();
    });

    python.stderr.on("data", (data) => {
        errorOutput += data.toString();
    });

    python.on("close", (code) => {

        clearTimeout(timeout);

        if (responded) return;

        if (code !== 0) {
            console.error("Python prediction failed:", errorOutput);

            responded = true;

            return res.status(500).json({
                success: false,
                message: "Prediction failed. Check server logs."
            });
        }

        try {
            const result = JSON.parse(output);

            if (!result.success) {
                responded = true;
                return res.status(500).json(result);
            }

            const history = readHistory();

            const historyRecord = {
                id: Date.now().toString(),
                created_at: new Date().toISOString(),
                input,
                prediction: result,
                evaluation: null
            };

            history.unshift(historyRecord);

            saveHistory(history);

            responded = true;

            return res.json({
                ...result,
                history_saved: true,
                history_id: historyRecord.id
            });

        } catch (error) {
            console.error("Prediction processing error:", error);

            responded = true;

            return res.status(500).json({
                success: false,
                message: "Unable to process prediction response."
            });
        }
    });

    python.on("error", (error) => {

        clearTimeout(timeout);

        console.error("Python execution error:", error);

        if (!responded && !res.headersSent) {
            responded = true;

            return res.status(500).json({
                success: false,
                message: "Unable to start Python ML engine."
            });
        }
    });

    python.stdin.on("error", (error) => {
        console.error("Python stdin error:", error);
    });

    python.stdin.write(JSON.stringify(input));
    python.stdin.end();

});

module.exports = router;