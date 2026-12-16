const express = require("express");
const router = express.Router();

const JOLPICA_API = "https://api.jolpi.ca/ergast/f1";

// FETCH ALL RACE RESULTS

router.get("/races", async (req, res) => {
  try {
    const year = Number(req.query.year || 2025);

    if (!Number.isInteger(year) || year < 1950 || year > 2026) {
      return res.status(400).json({
        success: false,
        message: "Invalid season year"
      });
    }

    const response = await fetch(
      `${JOLPICA_API}/${year}/results.json?limit=1000`,
      {
        headers: {
          "User-Agent": "FORMULAX/1.0"
        }
      }
    );

    if (!response.ok) {
      throw new Error(`Jolpica API returned status ${response.status}`);
    }

    const data = await response.json();

    const races = data.MRData?.RaceTable?.Races || [];

    const results = races.map((race) => ({
      round: Number(race.round),
      raceName: race.raceName,
      circuit: race.Circuit.circuitName,
      country: race.Circuit.Location.country,
      date: race.date,

      results: (race.Results || []).map((item) => ({
        position: Number(item.position),
        positionText: item.positionText,
        points: Number(item.points),

        driver: {
          id: item.Driver.driverId,
          name: `${item.Driver.givenName} ${item.Driver.familyName}`,
          nationality: item.Driver.nationality
        },

        team: item.Constructor.name,
        grid: Number(item.grid),
        laps: Number(item.laps),
        status: item.status,

        fastestLap: item.FastestLap
          ? {
              rank: Number(item.FastestLap.rank),
              time: item.FastestLap.Time?.time || null
            }
          : null
      }))
    }));

    res.json({
      success: true,
      season: year,
      count: results.length,
      races: results
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Race results fetch failed",
      error: error.message
    });
  }
});


// FETCH SPECIFIC RACE RESULT

router.get("/:year/:round", async (req, res) => {
  try {
    const year = Number(req.params.year);
    const round = Number(req.params.round);

    if (
      !Number.isInteger(year) ||
      year < 1950 ||
      year > 2026 ||
      !Number.isInteger(round) ||
      round < 1
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid year or race round"
      });
    }

    const response = await fetch(
      `${JOLPICA_API}/${year}/${round}/results/`,
      {
        headers: {
          "User-Agent": "FORMULAX/1.0"
        }
      }
    );

    if (!response.ok) {
      throw new Error(`Jolpica API returned status ${response.status}`);
    }

    const data = await response.json();

    const race = data.MRData?.RaceTable?.Races?.[0];

    if (!race) {
      return res.status(404).json({
        success: false,
        message: "Race not found"
      });
    }

    res.json({
      success: true,
      race
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Race result fetch failed",
      error: error.message
    });
  }
});

module.exports = router;