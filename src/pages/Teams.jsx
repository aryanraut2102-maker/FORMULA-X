
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const initialTeams = [
  { id: "mclaren", name: "McLaren", color: "#ff8000", base: "United Kingdom", country: "UK", image: "mclaren.png", drivers: ["Lando Norris", "Oscar Piastri"] },
  { id: "ferrari", name: "Ferrari", color: "#ff1744", base: "Italy", country: "ITALY", image: "ferrari.png", drivers: ["Lewis Hamilton", "Charles Leclerc"] },
  { id: "mercedes", name: "Mercedes", color: "#00e5d4", base: "United Kingdom", country: "UK", image: "mercedes.png", drivers: ["George Russell", "Kimi Antonelli"] },
  { id: "redbull", name: "Red Bull Racing", color: "#3155ff", base: "Austria", country: "AUSTRIA", image: "redbull.png", drivers: ["Max Verstappen", "Isack Hadjar"] },
  { id: "aston-martin", name: "Aston Martin", color: "#00a878", base: "United Kingdom", country: "UK", image: "aston-martin.png", drivers: ["Fernando Alonso", "Lance Stroll"] },
  { id: "williams", name: "Williams", color: "#168cff", base: "United Kingdom", country: "UK", image: "williams.png", drivers: ["Carlos Sainz", "Alex Albon"] },
  { id: "haas", name: "Haas", color: "#eeeeee", base: "United States", country: "USA", image: "haas.png", drivers: ["Esteban Ocon", "Oliver Bearman"] },
  { id: "audi", name: "Audi", color: "#e52b35", base: "Germany", country: "GERMANY", image: "audi.png", drivers: ["Nico Hulkenberg", "Gabriel Bortoleto"] },
  { id: "alpine", name: "Alpine", color: "#ff70b5", base: "France", country: "FRANCE", image: "alpine.png", drivers: ["Pierre Gasly", "Franco Colapinto"] },
  { id: "racing-bulls", name: "Racing Bulls", color: "#6b9fff", base: "Italy", country: "ITALY", image: "racing-bulls.png", drivers: ["Liam Lawson", "Arvid Lindblad"] },
  { id: "cadillac", name: "Cadillac", color: "#d6b66a", base: "United States", country: "USA", image: "cadillac.png", drivers: ["Sergio Perez", "Valtteri Bottas"] }
];

function Teams() {
  const [teams, setTeams] = useState(initialTeams);
  const [apiStatus, setApiStatus] = useState("CONNECTING");
  const [search, setSearch] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("ALL");
  const [sortOrder, setSortOrder] = useState("DEFAULT");

  useEffect(() => {
    const fetchTeams = async () => {
      try {
        const response = await fetch("https://formula-x-ozz0.onrender.com/api/teams");

        if (!response.ok) {
          throw new Error("Teams API connection failed");
        }

        const data = await response.json();

        if (!data.success || !Array.isArray(data.teams)) {
          throw new Error("Invalid Teams API response");
        }

        const updatedTeams = initialTeams.map((localTeam) => {
          const apiTeam = data.teams.find(
            (team) => team.id === localTeam.id
          );

          if (!apiTeam) return localTeam;

          return {
            ...localTeam,
            ...apiTeam,
            color: localTeam.color,
            image: localTeam.image,
            drivers: localTeam.drivers
          };
        });

        data.teams.forEach((apiTeam) => {
          const exists = updatedTeams.some(
            (team) => team.id === apiTeam.id
          );

          if (!exists) {
            updatedTeams.push({
              ...apiTeam,
              color: apiTeam.color || "#00e5d4",
              image: apiTeam.image || "",
              drivers: apiTeam.drivers || []
            });
          }
        });

        setTeams(updatedTeams);
        setApiStatus("ONLINE");

        console.log("FORMULA X Teams API Connected:", data);

      } catch (error) {
        console.error("Teams API Error:", error);
        setApiStatus("OFFLINE");
      }
    };

    fetchTeams();
  }, []);

  const countries = [
    ...new Set(teams.map((team) => team.country))
  ].sort();

  let filteredTeams = teams.filter((team) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      team.name.toLowerCase().includes(searchText) ||
      team.base.toLowerCase().includes(searchText) ||
      team.drivers.some((driver) =>
        driver.toLowerCase().includes(searchText)
      );

    const matchesCountry =
      selectedCountry === "ALL" ||
      team.country === selectedCountry;

    return matchesSearch && matchesCountry;
  });

  if (sortOrder === "AZ") {
    filteredTeams.sort((a, b) => a.name.localeCompare(b.name));
  }

  if (sortOrder === "ZA") {
    filteredTeams.sort((a, b) => b.name.localeCompare(a.name));
  }

  const clearFilters = () => {
    setSearch("");
    setSelectedCountry("ALL");
    setSortOrder("DEFAULT");
  };

  return (
    <div className="teams-page">

      {/* HEADER */}
      <div className="teams-header">
        <p>// FORMULA X CONSTRUCTOR DATABASE</p>

        <h1>
          THE <span>TEAMS</span>
        </h1>

        <p className="teams-subtitle">
          11 TEAMS. ONE CHAMPIONSHIP.
        </p>
      </div>

      {/* API STATUS */}
      <div className="teams-api-status">
        <span
          className={`api-status-indicator ${
            apiStatus === "ONLINE" ? "online" : "offline"
          }`}
        ></span>
        TEAM DATABASE: {apiStatus}
      </div>

      {/* CENTERED OVERVIEW */}
      <div className="team-overview">

        <div className="team-overview-box">
          <h2>{teams.length}</h2>
          <p>TEAMS</p>
        </div>

        <div className="team-overview-box">
          <h2>20</h2>
          <p>DRIVERS</p>
        </div>

      </div>

      {/* SEARCH */}
      <div className="team-search">
        <input
          type="text"
          placeholder="SEARCH TEAM / DRIVER / COUNTRY..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* FILTERS */}
      <div className="team-controls">

        <select
          value={selectedCountry}
          onChange={(e) => setSelectedCountry(e.target.value)}
        >
          <option value="ALL">ALL COUNTRIES</option>

          {countries.map((country) => (
            <option key={country} value={country}>
              {country}
            </option>
          ))}
        </select>

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="DEFAULT">DEFAULT ORDER</option>
          <option value="AZ">NAME: A - Z</option>
          <option value="ZA">NAME: Z - A</option>
        </select>

        <button
          className="team-clear-btn"
          onClick={clearFilters}
        >
          CLEAR FILTERS
        </button>

      </div>

      {/* RESULTS */}
      <div className="team-results">
        SHOWING <span>{filteredTeams.length}</span> OF {teams.length} TEAMS
      </div>

      {/* TEAM GRID */}
      {filteredTeams.length > 0 ? (
        <div className="teams-grid">

          {filteredTeams.map((team, index) => (
            <Link
              to={`/team/${team.id}`}
              className="team-card"
              key={team.id}
              style={{ "--team-color": team.color }}
            >

              <div className="team-card-top">
                <span>
                  TEAM {String(index + 1).padStart(2, "0")}
                </span>

                <span className="team-status">
                  ● ACTIVE
                </span>
              </div>

              <div className="team-car-container">

                {team.image && (
                  <img
                    src={`/images/teams/${team.image}`}
                    alt={`${team.name} F1 Car`}
                    className="team-car-image"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                      const fallback = e.currentTarget.nextElementSibling;
                      if (fallback) fallback.style.display = "flex";
                    }}
                  />
                )}

                <div
                  className="team-image-fallback"
                  style={{
                    display: team.image ? "none" : "flex"
                  }}
                >
                  {team.name.substring(0, 1)}
                </div>

              </div>

              <div className="team-card-details">

                <h2>{team.name}</h2>

                <p className="team-base">
                  BASE: {team.base.toUpperCase()}
                </p>

                <div className="team-driver-preview">
                  <span>DRIVERS</span>
                  <p>{team.drivers.join(" / ")}</p>
                </div>

                <div className="team-line"></div>

                <div className="team-card-footer">
                  <span>FORMULA X GARAGE</span>
                  <span>VIEW PROFILE ↗</span>
                </div>

              </div>

            </Link>
          ))}

        </div>
      ) : (
        <div className="no-teams">
          NO TEAMS FOUND
        </div>
      )}

      {/* FOOTER */}
      <div className="team-page-footer">
        FORMULA X // TEAM DATABASE // 2026
      </div>

    </div>
  );
}

export default Teams;
