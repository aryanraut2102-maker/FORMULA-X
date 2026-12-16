const express = require("express");
const router = express.Router();

const OPENF1_API = "https://api.openf1.org/v1";

// TEST OPENF1 CONNECTION
router.get("/status", async (req, res) => {
  try {
    const response = await fetch(
      `${OPENF1_API}/meetings?year=2026`
    );

    if (!response.ok) {
      throw new Error("OpenF1 API request failed");
    }

    const data = await response.json();

    res.json({
      success: true,
      message: "OpenF1 API Connected Successfully",
      source: "OpenF1",
      year: 2026,
      totalMeetings: data.length
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "OpenF1 API Connection Failed",
      error: error.message
    });
  }
});

// FETCH RACE CALENDAR
router.get("/meetings", async (req, res) => {
  try {
    const year = Number(req.query.year || 2026);

    if (!Number.isInteger(year) || year < 2023 || year > 2026) {
      return res.status(400).json({
        success: false,
        message: "Year must be between 2023 and 2026"
      });
    }

    const response = await fetch(
      `${OPENF1_API}/meetings?year=${year}`
    );

    if (!response.ok) {
      throw new Error("Unable to fetch race calendar");
    }

    const data = await response.json();

    res.json({
      success: true,
      count: data.length,
      meetings: data
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Race calendar fetch failed",
      error: error.message
    });
  }
});

// FETCH RACE SESSIONS
router.get("/sessions", async (req, res) => {
  try {
    const year = Number(req.query.year || 2026);

    if (!Number.isInteger(year) || year < 2023 || year > 2026) {
      return res.status(400).json({
        success: false,
        message: "Invalid year"
      });
    }

    const response = await fetch(
      `${OPENF1_API}/sessions?year=${year}`
    );

    if (!response.ok) {
      throw new Error("Unable to fetch sessions");
    }

    const data = await response.json();

    res.json({
      success: true,
      count: data.length,
      sessions: data
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Session fetch failed",
      error: error.message
    });
  }
});

module.exports = router;
