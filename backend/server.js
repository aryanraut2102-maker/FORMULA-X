const express = require("express");
const cors = require("cors");
require("dotenv").config();

// IMPORT API ROUTES

const driversRoute = require("./routes/drivers");
const teamsRoute = require("./routes/teams");
const f1Route = require("./routes/f1");
const standingsRoute = require("./routes/standings");
const resultsRoute = require("./routes/results");

const app = express();

// MIDDLEWARE

app.use(cors());
app.use(express.json());

// API ROUTES

app.use("/api/drivers", driversRoute);
app.use("/api/teams", teamsRoute);
app.use("/api/f1", f1Route);
app.use("/api/standings", standingsRoute);
app.use("/api/results", resultsRoute);

// HOME ROUTE

app.get("/", (req, res) => {
  res.json({
    message: "FORMULA X Backend Connected Successfully!",
    status: "ONLINE"
  });
});

// BACKEND STATUS

app.get("/api/status", (req, res) => {
  res.json({
    project: "FORMULA X",
    backend: "Connected",
    version: "1.0.0",
    apis: {
      drivers: "ACTIVE",
      teams: "ACTIVE",
      formula1: "ACTIVE",
      standings: "ACTIVE"
    }
  });
});

// SERVER

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("--------------------------------");
  console.log("       FORMULA X BACKEND");
  console.log("--------------------------------");
  console.log("Server: ONLINE");
  console.log("Port: " + PORT);
  console.log("Drivers API: ACTIVE");
  console.log("Teams API: ACTIVE");
  console.log("F1 API: ACTIVE");
  console.log("Standings API: ACTIVE");
  console.log("--------------------------------");
});