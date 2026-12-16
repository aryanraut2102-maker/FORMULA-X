import { useEffect, useState } from "react";

const API_URL = "https://formula-x-ozz0.onrender.com/api/results";

function Results() {
  const [year, setYear] = useState(2025);
  const [races, setRaces] = useState([]);
  const [selectedRace, setSelectedRace] = useState("");
  const [raceDetails, setRaceDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchResults = async () => {
      try {
        setLoading(true);
        setError("");
        setSelectedRace("");
        setRaceDetails(null);

        const response = await fetch(
          `${API_URL}/races?year=${year}`
        );

        if (!response.ok) {
          throw new Error("Unable to fetch race results");
        }

        const data = await response.json();

        if (!data.success) {
          throw new Error(data.message || "Results unavailable");
        }

        setRaces(data.races || []);
      } catch (err) {
        setError(err.message);
        setRaces([]);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [year]);

  const handleRaceSelect = (race) => {
    setSelectedRace(String(race.round));
    setRaceDetails(race);
  };

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <div className="results-page">
      <style>{`
        .results-page {
          min-height: 100vh;
          padding: 120px 6% 80px;
          color: white;
          background:
            radial-gradient(circle at 10% 10%, #102d45, transparent 35%),
            radial-gradient(circle at 90% 80%, #24113b, transparent 35%),
            #050810;
        }

        .results-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 25px;
          margin-bottom: 40px;
        }

        .results-tag {
          color: #00eaff;
          font-size: 12px;
          letter-spacing: 5px;
          font-weight: 800;
        }

        .results-title {
          font-size: clamp(38px, 6vw, 65px);
          font-weight: 900;
          margin: 12px 0;
        }

        .results-title span {
          color: #00eaff;
        }

        .results-description {
          color: #9baabd;
          font-size: 14px;
        }

        .results-year {
          padding: 14px 22px;
          color: #00eaff;
          background: #101b2a;
          border: 1px solid #00eaff;
          border-radius: 8px;
          outline: none;
        }

        .results-status {
          color: #00eaff;
          font-size: 12px;
          letter-spacing: 2px;
          margin-bottom: 25px;
        }

        .results-layout {
          display: grid;
          grid-template-columns: 300px 1fr;
          gap: 25px;
          align-items: start;
        }

        .race-list {
          padding: 20px;
          background: #0b1220;
          border: 1px solid rgba(0,234,255,0.2);
          border-radius: 12px;
        }

        .race-list h3 {
          color: #00eaff;
          font-size: 14px;
          letter-spacing: 2px;
          margin-bottom: 20px;
        }

        .race-select {
          display: block;
          width: 100%;
          padding: 14px;
          margin-bottom: 10px;
          text-align: left;
          background: #101b2a;
          border: 1px solid #263447;
          border-radius: 7px;
          color: #b8c5d6;
          cursor: pointer;
          transition: 0.3s;
        }

        .race-select:hover,
        .race-select.active {
          border-color: #00eaff;
          color: #00eaff;
          background: rgba(0,234,255,0.08);
        }

        .race-select strong {
          display: block;
          font-size: 13px;
          margin-bottom: 5px;
        }

        .race-select small {
          font-size: 11px;
          color: #8190a5;
        }

        .race-details {
          min-width: 0;
          padding: 25px;
          background: #0b1220;
          border: 1px solid rgba(0,234,255,0.2);
          border-radius: 12px;
        }

        .race-details h2 {
          font-size: 27px;
          margin-bottom: 10px;
        }

        .race-meta {
          color: #9baabd;
          font-size: 13px;
          margin-bottom: 25px;
        }

        .results-table-wrapper {
          overflow-x: auto;
        }

        .results-table {
          width: 100%;
          min-width: 650px;
          border-collapse: collapse;
        }

        .results-table th {
          padding: 17px;
          color: #00eaff;
          background: #101b2a;
          text-align: left;
          font-size: 11px;
          letter-spacing: 2px;
        }

        .results-table td {
          padding: 17px;
          border-bottom: 1px solid #202d40;
          font-size: 13px;
        }

        .results-table tbody tr:hover {
          background: rgba(0,234,255,0.06);
        }

        .result-position {
          color: #00eaff;
          font-size: 18px;
          font-weight: 900;
        }

        .result-driver {
          font-weight: 800;
        }

        .result-team {
          color: #9baabd;
        }

        .result-points {
          color: #00eaff;
          font-weight: 900;
        }

        .fastest-lap {
          color: #d77bff;
          font-weight: 800;
        }

        .results-message {
          padding: 45px 20px;
          text-align: center;
          background: #101827;
          border: 1px solid #263447;
          border-radius: 12px;
          color: #9baabd;
        }

        .results-message strong {
          display: block;
          color: #00eaff;
          font-size: 20px;
          margin-bottom: 12px;
        }

        @media(max-width: 850px) {
          .results-layout {
            grid-template-columns: 1fr;
          }

          .race-list {
            max-height: 400px;
            overflow-y: auto;
          }
        }

        @media(max-width: 600px) {
          .results-page {
            padding: 100px 5% 50px;
          }

          .race-details {
            padding: 15px;
          }
        }
      `}</style>

      <div className="results-header">
        <div>
          <div className="results-tag">
            FORMULA X // RACE DATABASE
          </div>

          <h1 className="results-title">
            RACE <span>RESULTS</span>
          </h1>

          <p className="results-description">
            Explore Formula 1 Grand Prix race results and driver performance.
          </p>
        </div>

        <select
          className="results-year"
          value={year}
          onChange={(e) => setYear(Number(e.target.value))}
        >
          {[2026, 2025, 2024, 2023].map((y) => (
            <option key={y} value={y}>
              SEASON {y}
            </option>
          ))}
        </select>
      </div>

      <div className="results-status">
        ● JOLPICA DATABASE //{" "}
        {loading ? "FETCHING DATA..." : "CONNECTED"}
      </div>

      {loading ? (
        <div className="results-message">
          <strong>LOADING RACE RESULTS...</strong>
          Fetching championship race data.
        </div>
      ) : error ? (
        <div className="results-message">
          <strong>CONNECTION ERROR</strong>
          {error}
        </div>
      ) : races.length === 0 ? (
        <div className="results-message">
          <strong>NO RACE RESULTS</strong>
          No race results available for this season.
        </div>
      ) : (
        <div className="results-layout">
          <aside className="race-list">
            <h3>GRAND PRIX / {races.length}</h3>

            {races.map((race) => (
              <button
                key={race.round}
                className={`race-select ${
                  selectedRace === String(race.round) ? "active" : ""
                }`}
                onClick={() => handleRaceSelect(race)}
              >
                <strong>
                  ROUND {String(race.round).padStart(2, "0")} —{" "}
                  {race.raceName}
                </strong>

                <small>
                  {race.country} · {formatDate(race.date)}
                </small>
              </button>
            ))}
          </aside>

          <section className="race-details">
            {!raceDetails ? (
              <div className="results-message">
                <strong>SELECT A GRAND PRIX</strong>
                Choose a race from the list to see its results.
              </div>
            ) : (
              <>
                <h2>{raceDetails.raceName}</h2>

                <div className="race-meta">
                  {raceDetails.circuit} · {raceDetails.country}
                  <br />
                  {formatDate(raceDetails.date)}
                </div>

                <div className="results-table-wrapper">
                  <table className="results-table">
                    <thead>
                      <tr>
                        <th>POS</th>
                        <th>DRIVER</th>
                        <th>TEAM</th>
                        <th>GRID</th>
                        <th>POINTS</th>
                        <th>STATUS</th>
                        <th>FASTEST LAP</th>
                      </tr>
                    </thead>

                    <tbody>
                      {(raceDetails.results || []).map((result, index) => (
                        <tr key={`${result.driver?.id || index}-${index}`}>
                          <td>
                            <span className="result-position">
                              {result.positionText || result.position}
                            </span>
                          </td>

                          <td>
                            <span className="result-driver">
                              {result.driver?.name || "Unknown"}
                            </span>
                          </td>

                          <td className="result-team">
                            {result.team || "—"}
                          </td>

                          <td>{result.grid ?? "—"}</td>

                          <td>
                            <span className="result-points">
                              {result.points ?? 0}
                            </span>
                          </td>

                          <td>{result.status || "—"}</td>

                          <td className="fastest-lap">
                            {result.fastestLap?.time || "—"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </section>
        </div>
      )}
    </div>
  );
}

export default Results;