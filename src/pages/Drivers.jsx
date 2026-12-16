
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const initialDrivers = [
  { name: "Max Verstappen", team: "Red Bull Racing", number: 3, color: "#3155ff", country: "NETHERLANDS", image: "max-verstappen.png" },
  { name: "Lewis Hamilton", team: "Ferrari", number: 44, color: "#ff1744", country: "UNITED KINGDOM", image: "lewis-hamilton.png" },
  { name: "Charles Leclerc", team: "Ferrari", number: 16, color: "#ff1744", country: "MONACO", image: "charles-leclerc.png" },
  { name: "Lando Norris", team: "McLaren", number: 1, color: "#ff8000", country: "UNITED KINGDOM", image: "lando-norris.png" },
  { name: "Oscar Piastri", team: "McLaren", number: 81, color: "#ff8000", country: "AUSTRALIA", image: "oscar-piastri.png" },
  { name: "George Russell", team: "Mercedes", number: 63, color: "#00e5d4", country: "UNITED KINGDOM", image: "george-russell.png" },
  { name: "Kimi Antonelli", team: "Mercedes", number: 12, color: "#00e5d4", country: "ITALY", image: "kimi-antonelli.png" },
  { name: "Fernando Alonso", team: "Aston Martin", number: 14, color: "#00a878", country: "SPAIN", image: "fernando-alonso.png" },
  { name: "Carlos Sainz", team: "Williams", number: 55, color: "#168cff", country: "SPAIN", image: "carlos-sainz.png" },
  { name: "Alex Albon", team: "Williams", number: 23, color: "#168cff", country: "THAILAND", image: "alex-albon.png" },
  { name: "Pierre Gasly", team: "Alpine", number: 10, color: "#ff70b5", country: "FRANCE", image: "pierre-gasly.png" },
  { name: "Franco Colapinto", team: "Alpine", number: 43, color: "#ff70b5", country: "ARGENTINA", image: "franco-colapinto.png" },
  { name: "Nico Hulkenberg", team: "Audi", number: 27, color: "#e52b35", country: "GERMANY", image: "nico-hulkenberg.png" },
  { name: "Gabriel Bortoleto", team: "Audi", number: 5, color: "#e52b35", country: "BRAZIL", image: "gabriel-bortoleto.png" },
  { name: "Esteban Ocon", team: "Haas", number: 31, color: "#eeeeee", country: "FRANCE", image: "esteban-ocon.png" },
  { name: "Oliver Bearman", team: "Haas", number: 87, color: "#eeeeee", country: "UNITED KINGDOM", image: "oliver-bearman.png" },
  { name: "Liam Lawson", team: "Racing Bulls", number: 30, color: "#6b9fff", country: "NEW ZEALAND", image: "liam-lawson.png" },
  { name: "Arvid Lindblad", team: "Racing Bulls", number: 41, color: "#6b9fff", country: "UNITED KINGDOM", image: "arvid-lindblad.png" },
  { name: "Sergio Perez", team: "Cadillac", number: 11, color: "#d6b66a", country: "MEXICO", image: "sergio-perez.png" },
  { name: "Valtteri Bottas", team: "Cadillac", number: 77, color: "#d6b66a", country: "FINLAND", image: "valtteri-bottas.png" }
];

function Drivers() {
  const [drivers, setDrivers] = useState(initialDrivers);

  const [apiStatus, setApiStatus] = useState("CONNECTING");
  const [search, setSearch] = useState("");
  const [selectedTeam, setSelectedTeam] = useState("ALL");
  const [selectedCountry, setSelectedCountry] = useState("ALL");
  const [sortOrder, setSortOrder] = useState("DEFAULT");
  const [currentPage, setCurrentPage] = useState(1);

  const driversPerPage = 8;

  // CONNECT TO BACKEND API
  useEffect(() => {
    const fetchDrivers = async () => {
      try {
        const response = await fetch("https://formula-x-ozz0.onrender.com/api/drivers");

        if (!response.ok) {
          throw new Error("Unable to fetch drivers");
        }

        const data = await response.json();

        if (!data.success || !Array.isArray(data.drivers)) {
          throw new Error("Invalid drivers API response");
        }

        // Merge backend data with existing frontend data.
        // This keeps all 20 driver cards and their images.

        const updatedDrivers = initialDrivers.map((localDriver) => {
          const apiDriver = data.drivers.find(
            (driver) => driver.number === localDriver.number
          );

          if (!apiDriver) {
            return localDriver;
          }

          return {
            ...localDriver,
            ...apiDriver,
            color: localDriver.color,
            image: localDriver.image,
            country: localDriver.country
          };
        });

        // Add any new API drivers not already in the frontend list.
        data.drivers.forEach((apiDriver) => {
          const alreadyExists = updatedDrivers.some(
            (driver) => driver.number === apiDriver.number
          );

          if (!alreadyExists) {
            updatedDrivers.push({
              ...apiDriver,
              color: "#00e5d4",
              country: (apiDriver.country || "UNKNOWN").toUpperCase(),
              image: ""
            });
          }
        });

        setDrivers(updatedDrivers);
        setApiStatus("ONLINE");

        console.log("FORMULA X Drivers API Connected:", data);

      } catch (error) {
        console.error("Drivers API Error:", error);
        setApiStatus("OFFLINE");
      }
    };

    fetchDrivers();
  }, []);

  // FILTER OPTIONS
  const teams = [...new Set(drivers.map((d) => d.team))].sort();
  const countries = [...new Set(drivers.map((d) => d.country))].sort();

  // SEARCH AND FILTER
  let filteredDrivers = drivers.filter((driver) => {
    const matchesSearch =
      driver.name.toLowerCase().includes(search.toLowerCase()) ||
      driver.team.toLowerCase().includes(search.toLowerCase()) ||
      driver.country.toLowerCase().includes(search.toLowerCase());

    const matchesTeam =
      selectedTeam === "ALL" || driver.team === selectedTeam;

    const matchesCountry =
      selectedCountry === "ALL" || driver.country === selectedCountry;

    return matchesSearch && matchesTeam && matchesCountry;
  });

  // SORTING
  if (sortOrder === "AZ") {
    filteredDrivers.sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  }

  if (sortOrder === "ZA") {
    filteredDrivers.sort((a, b) =>
      b.name.localeCompare(a.name)
    );
  }

  // PAGINATION
  const totalPages = Math.ceil(filteredDrivers.length / driversPerPage);

  const startIndex = (currentPage - 1) * driversPerPage;

  const currentDrivers = filteredDrivers.slice(
    startIndex,
    startIndex + driversPerPage
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [search, selectedTeam, selectedCountry, sortOrder]);

  // CLEAR FILTERS
  const clearFilters = () => {
    setSearch("");
    setSelectedTeam("ALL");
    setSelectedCountry("ALL");
    setSortOrder("DEFAULT");
    setCurrentPage(1);
  };

  return (
    <div className="drivers-page neon-drivers">

      {/* HEADER */}
      <div className="drivers-header">
        <p>// FORMULA X DATABASE</p>
        <h1>THE DRIVERS</h1>
        <h3>20 ELITE RACERS. ONE WORLD CHAMPIONSHIP.</h3>
      </div>

      {/* API CONNECTION STATUS */}
      <div className="drivers-api-status">
        <span
          className={`api-status-indicator ${
            apiStatus === "ONLINE" ? "online" : "offline"
          }`}
        ></span>

        DRIVER DATABASE: {apiStatus}
      </div>

      {/* SEARCH */}
      <div className="driver-search">
        <input
          type="text"
          placeholder="SEARCH DRIVER / TEAM / COUNTRY..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* FILTERS */}
      <div className="driver-controls">

        <div className="team-filter">
          <select
            value={selectedTeam}
            onChange={(e) => setSelectedTeam(e.target.value)}
          >
            <option value="ALL">ALL TEAMS</option>

            {teams.map((team) => (
              <option key={team} value={team}>
                {team}
              </option>
            ))}
          </select>
        </div>

        <div className="team-filter">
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
        </div>

        <div className="sort-filter">
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="DEFAULT">DEFAULT ORDER</option>
            <option value="AZ">NAME: A - Z</option>
            <option value="ZA">NAME: Z - A</option>
          </select>
        </div>

      </div>

      {/* CLEAR FILTER */}
      <button
        className="clear-filter"
        onClick={clearFilters}
      >
        CLEAR ALL FILTERS
      </button>

      {/* RESULTS */}
      <div className="results-count">
        SHOWING <span>{filteredDrivers.length}</span> OF {drivers.length} DRIVERS
      </div>

      {/* DRIVER CARDS */}
      {currentDrivers.length > 0 ? (
        <div className="drivers-grid">

          {currentDrivers.map((driver) => (
            <Link
              to={"/driver/" + driver.number}
              className="neon-driver-link"
              key={driver.number}
              style={{ "--team-color": driver.color }}
            >

              <div className="neon-driver-card">

                <div className="driver-image-container">

                  {driver.image && (
                    <img
                      src={`/images/drivers/${driver.image}`}
                      alt={driver.name}
                      className="driver-photo"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  )}

                  <div className="driver-image-overlay"></div>

                  <span className="driver-number">
                    {driver.number}
                  </span>

                </div>

                <div className="driver-card-details">

                  <div className="driver-country">
                    {driver.country}
                  </div>

                  <h2>{driver.name}</h2>

                  <p>{driver.team}</p>

                  <div className="driver-card-footer">
                    VIEW PROFILE ↗
                  </div>

                </div>

              </div>

            </Link>
          ))}

        </div>
      ) : (
        <div className="no-drivers">
          NO DRIVERS FOUND
        </div>
      )}

      {/* PAGINATION */}
      {totalPages > 1 && (
        <div className="driver-pagination">

          <button
            className="page-btn"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
          >
            ← PREVIOUS
          </button>

          <div className="page-numbers">
            {Array.from(
              { length: totalPages },
              (_, index) => (
                <button
                  key={index + 1}
                  className={`page-number ${
                    currentPage === index + 1 ? "active" : ""
                  }`}
                  onClick={() => setCurrentPage(index + 1)}
                >
                  {index + 1}
                </button>
              )
            )}
          </div>

          <button
            className="page-btn"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
          >
            NEXT →
          </button>

        </div>
      )}

      <div className="pagination-info">
        PAGE {currentPage} OF {totalPages || 1}
      </div>

    </div>
  );
}

export default Drivers;
