const express = require("express");
const cors = require("cors");
require("dotenv").config();

const driversRoute = require("./routes/drivers");
const teamsRoute = require("./routes/teams");
const f1Route = require("./routes/f1");
const standingsRoute = require("./routes/standings");
const resultsRoute = require("./routes/results");
const predictionRoute = require("./routes/prediction");
const modelMetricsRoute = require("./routes/modelMetrics");
const featureImportanceRoute = require("./routes/featureImportance");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        project: "FORMULA X",
        status: "ONLINE"
    });
});

app.get("/api/status", (req, res) => {
    res.json({
        success: true,
        project: "FORMULA X",
        backend: "ONLINE",
        registeredRoutes: [
            "/api/drivers",
            "/api/teams",
            "/api/f1",
            "/api/standings",
            "/api/results",
            "/api/predictions",
            "/api/model-metrics",
            "/api/feature-importance"
        ]
    });
});

app.use("/api/drivers", driversRoute);
app.use("/api/teams", teamsRoute);
app.use("/api/f1", f1Route);
app.use("/api/standings", standingsRoute);
app.use("/api/results", resultsRoute);
app.use("/api/predictions", predictionRoute);
app.use("/api/model-metrics", modelMetricsRoute);
app.use("/api/feature-importance", featureImportanceRoute);

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "API route not found",
        requestedUrl: req.originalUrl
    });
});

app.use((err, req, res, next) => {
    console.error(err);

    res.status(500).json({
        success: false,
        message: err.message
    });
});

app.listen(PORT, () => {
    console.log("================================");
    console.log("       FORMULA X BACKEND");
    console.log("================================");
    console.log(`Server: http://localhost:${PORT}`);
    console.log("Prediction API: ENABLED");
    console.log("Model Metrics API: ENABLED");
    console.log("Feature Importance API: ENABLED");
    console.log("================================");
});