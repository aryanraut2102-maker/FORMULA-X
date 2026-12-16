const express = require("express");
const router = express.Router();

const drivers = [
  {
    id: 1,
    name: "Max Verstappen",
    team: "Red Bull Racing",
    number: 3,
    country: "Netherlands"
  },
  {
    id: 2,
    name: "Lewis Hamilton",
    team: "Ferrari",
    number: 44,
    country: "United Kingdom"
  },
  {
    id: 3,
    name: "Charles Leclerc",
    team: "Ferrari",
    number: 16,
    country: "Monaco"
  },
  {
    id: 4,
    name: "Lando Norris",
    team: "McLaren",
    number: 1,
    country: "United Kingdom"
  },
  {
    id: 5,
    name: "Oscar Piastri",
    team: "McLaren",
    number: 81,
    country: "Australia"
  }
];

router.get("/", (req, res) => {
  res.json({
    success: true,
    count: drivers.length,
    drivers: drivers
  });
});

module.exports = router;
