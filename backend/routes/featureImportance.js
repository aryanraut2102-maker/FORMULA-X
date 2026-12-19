const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();

const importancePath = path.resolve(
    __dirname,
    "../../ml-engine/models/feature_importance.json"
);

router.get("/", (req, res) => {
    try {
        if (!fs.existsSync(importancePath)) {
            return res.status(404).json({
                success: false,
                message: "Feature importance file not found. Train the model first."
            });
        }

        const importance = JSON.parse(
            fs.readFileSync(importancePath, "utf8")
        );

        return res.json({
            success: true,
            count: importance.length,
            data: importance
        });

    } catch (error) {
        console.error("Feature Importance Error:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

module.exports = router;