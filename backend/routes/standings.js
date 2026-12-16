const express = require("express");
const router = express.Router();

const JOLPICA_API = "https://api.jolpi.ca/ergast/f1";

// DRIVER CHAMPIONSHIP STANDINGS

router.get("/drivers", async (req, res) => {
  try {
    const year = Number(req.query.year || 2026);

    if (!Number.isInteger(year) || year < 1950 || year > 2026) {
      return res.status(400).json({
        success: false,
        message: "Invalid season year"
      });
    }

    const response = await fetch(
      `${JOLPICA_API}/${year}/driverstandings/1.json?limit=100`,
      {
        headers: {
          "User-Agent": "FORMULAX/1.0"
        }
      }
    );

    if (!response.ok) {
      throw new Error("Jolpica API request failed");
    }

    const data = await response.json();

    const standings =
      data.MRData?.StandingsTable?.StandingsLists?.[0]
        ?.DriverStandings || [];

    res.json({
      success: true,
      season: year,
      count: standings.length,
      standings: standings.map((item) => ({
        position: Number(item.position),
        points: Number(item.points),
        wins: Number(item.wins),
        driver: {
          id: item.Driver.driverId,
          name: `${item.Driver.givenName} ${item.Driver.familyName}`,
          nationality: item.Driver.nationality,
          code: item.Driver.code || ""
        },
        team: item.Constructors?.[0]?.name || "Unknown"
      }))
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Driver standings fetch failed",
      error: error.message
    });
  }
});


// CONSTRUCTOR CHAMPIONSHIP STANDINGS

router.get("/constructors", async (req, res) => {
  try {
    const year = Number(req.query.year || 2026);

    if (!Number.isInteger(year) || year < 1950 || year > 2026) {
      return res.status(400).json({
        success: false,
        message: "Invalid season year"
      });
    }

    const response = await fetch(
      `${JOLPICA_API}/${year}/constructorstandings/1.json?limit=100`,
      {
        headers: {
          "User-Agent": "FORMULAX/1.0"
        }
      }
    );

    if (!response.ok) {
      throw new Error("Jolpica API request failed");
    }

    const data = await response.json();

    const standings =
      data.MRData?.StandingsTable?.StandingsLists?.[0]
        ?.ConstructorStandings || [];

    res.json({
      success: true,
      season: year,
      count: standings.length,
      standings: standings.map((item) => ({
        position: Number(item.position),
        points: Number(item.points),
        wins: Number(item.wins),
        team: {
          id: item.Constructor.constructorId,
          name: item.Constructor.name,
          nationality: item.Constructor.nationality
        }
      }))
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Constructor standings fetch failed",
      error: error.message
    });
  }
});

module.exports = router;
