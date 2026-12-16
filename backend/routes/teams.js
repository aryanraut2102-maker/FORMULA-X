const express = require("express");
const router = express.Router();

const teams = [
  {
    id: "mclaren",
    name: "McLaren",
    color: "#ff8000",
    base: "United Kingdom",
    country: "UK",
    image: "mclaren.png",
    drivers: ["Lando Norris", "Oscar Piastri"]
  },
  {
    id: "ferrari",
    name: "Ferrari",
    color: "#ff1744",
    base: "Italy",
    country: "ITALY",
    image: "ferrari.png",
    drivers: ["Lewis Hamilton", "Charles Leclerc"]
  },
  {
    id: "mercedes",
    name: "Mercedes",
    color: "#00e5d4",
    base: "United Kingdom",
    country: "UK",
    image: "mercedes.png",
    drivers: ["George Russell", "Kimi Antonelli"]
  },
  {
    id: "redbull",
    name: "Red Bull Racing",
    color: "#3155ff",
    base: "Austria",
    country: "AUSTRIA",
    image: "redbull.png",
    drivers: ["Max Verstappen", "Isack Hadjar"]
  },
  {
    id: "aston-martin",
    name: "Aston Martin",
    color: "#00a878",
    base: "United Kingdom",
    country: "UK",
    image: "aston-martin.png",
    drivers: ["Fernando Alonso", "Lance Stroll"]
  },
  {
    id: "williams",
    name: "Williams",
    color: "#168cff",
    base: "United Kingdom",
    country: "UK",
    image: "williams.png",
    drivers: ["Carlos Sainz", "Alex Albon"]
  },
  {
    id: "haas",
    name: "Haas",
    color: "#eeeeee",
    base: "United States",
    country: "USA",
    image: "haas.png",
    drivers: ["Esteban Ocon", "Oliver Bearman"]
  },
  {
    id: "audi",
    name: "Audi",
    color: "#e52b35",
    base: "Germany",
    country: "GERMANY",
    image: "audi.png",
    drivers: ["Nico Hulkenberg", "Gabriel Bortoleto"]
  },
  {
    id: "alpine",
    name: "Alpine",
    color: "#ff70b5",
    base: "France",
    country: "FRANCE",
    image: "alpine.png",
    drivers: ["Pierre Gasly", "Franco Colapinto"]
  },
  {
    id: "racing-bulls",
    name: "Racing Bulls",
    color: "#6b9fff",
    base: "Italy",
    country: "ITALY",
    image: "racing-bulls.png",
    drivers: ["Liam Lawson", "Arvid Lindblad"]
  },
  {
    id: "cadillac",
    name: "Cadillac",
    color: "#d6b66a",
    base: "United States",
    country: "USA",
    image: "cadillac.png",
    drivers: ["Sergio Perez", "Valtteri Bottas"]
  }
];

router.get("/", (req, res) => {
  res.json({
    success: true,
    count: teams.length,
    teams: teams
  });
});

router.get("/:id", (req, res) => {
  const team = teams.find((t) => t.id === req.params.id);

  if (!team) {
    return res.status(404).json({
      success: false,
      message: "Team not found"
    });
  }

  res.json({
    success: true,
    team: team
  });
});

module.exports = router;