const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();

const metricsPath = path.resolve(
    __dirname,
    "../../ml-engine/models/model_metrics.json"
);

router.get("/", (req, res) => {
    try {
        if (!fs.existsSync(metricsPath)) {
            return res.status(404).json({
                success: false,
                message: "Model metrics file not found.",
                path: metricsPath
            });
        }

        const metrics = JSON.parse(
            fs.readFileSync(metricsPath, "utf8")
        );

        return res.json({
            success: true,
            data: metrics
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

module.exports = router;