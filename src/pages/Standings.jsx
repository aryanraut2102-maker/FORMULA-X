import { useEffect, useState } from "react";

const API_URL = "https://formula-x-ozz0.onrender.com/api/standings";

function Standings() {
  const [activeTab, setActiveTab] = useState("drivers");
  const [year, setYear] = useState(2026);

  const [drivers, setDrivers] = useState([]);
  const [constructors, setConstructors] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // FETCH STANDINGS DATA
  useEffect(() => {
    const fetchStandings = async () => {
      try {
        setLoading(true);
        setError("");

        const [driverResponse, teamResponse] =
          await Promise.all([
            fetch(`${API_URL}/drivers?year=${year}`),
            fetch(`${API_URL}/constructors?year=${year}`)
          ]);

        if (!driverResponse.ok || !teamResponse.ok) {
          throw new Error("Unable to fetch championship data");
        }

        const driverData = await driverResponse.json();
        const teamData = await teamResponse.json();

        if (!driverData.success || !teamData.success) {
          throw new Error("Standings data unavailable");
        }

        setDrivers(driverData.standings || []);
        setConstructors(teamData.standings || []);

      } catch (err) {
        setError(err.message);
        setDrivers([]);
        setConstructors([]);
      } finally {
        setLoading(false);
      }
    };

    fetchStandings();
  }, [year]);

  const currentData =
    activeTab === "drivers" ? drivers : constructors;

  return (
    <div className="standings-page">

      <style>{`

        .standings-page {
          min-height: 100vh;
          padding: 120px 6% 80px;
          color: white;
          background:
            radial-gradient(circle at 10% 10%, #102d45, transparent 35%),
            radial-gradient(circle at 90% 80%, #24113b, transparent 35%),
            #050810;
        }

        .standings-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 25px;
          margin-bottom: 40px;
        }

        .standings-tag {
          color: #00eaff;
          font-size: 12px;
          letter-spacing: 5px;
          font-weight: 800;
        }

        .standings-title {
          font-size: clamp(38px, 6vw, 65px);
          font-weight: 900;
          margin: 12px 0;
          line-height: 1.15;
        }

        .standings-title span {
          color: #00eaff;
        }

        .standings-description {
          color: #9baabd;
          font-size: 14px;
          margin-top: 10px;
        }

        .standings-year {
          padding: 14px 22px;
          color: #00eaff;
          background: #101b2a;
          border: 1px solid #00eaff;
          border-radius: 8px;
          outline: none;
        }

        .standings-tabs {
          display: flex;
          gap: 12px;
          margin-bottom: 30px;
          flex-wrap: wrap;
        }

        .standings-tab {
          padding: 14px 25px;
          border: 1px solid #263447;
          background: #101827;
          color: #9baabd;
          border-radius: 7px;
          cursor: pointer;
          font-weight: 800;
          letter-spacing: 1px;
          transition: 0.3s;
        }

        .standings-tab.active {
          background: #00eaff;
          color: #050810;
          border-color: #00eaff;
        }

        .standings-tab:hover {
          border-color: #00eaff;
        }

        .standings-status {
          color: #00eaff;
          font-size: 12px;
          letter-spacing: 2px;
          margin-bottom: 20px;
        }

        .standings-table-wrapper {
          overflow-x: auto;
          border: 1px solid rgba(0,234,255,0.2);
          border-radius: 12px;
          background: #0b1220;
        }

        .standings-table {
          width: 100%;
          min-width: 650px;
          border-collapse: collapse;
        }

        .standings-table th {
          padding: 20px;
          text-align: left;
          color: #00eaff;
          font-size: 11px;
          letter-spacing: 2px;
          background: #101b2a;
        }

        .standings-table td {
          padding: 20px;
          border-top: 1px solid #202d40;
          font-size: 14px;
        }

        .standings-table tr {
          transition: 0.25s;
        }

        .standings-table tbody tr:hover {
          background: rgba(0,234,255,0.07);
        }

        .position-number {
          color: #00eaff;
          font-size: 19px;
          font-weight: 900;
        }

        .champion-position {
          color: #ffd166;
        }

        .competitor-name {
          font-weight: 800;
          color: white;
        }

        .competitor-subtitle {
          display: block;
          color: #8292a8;
          font-size: 11px;
          margin-top: 5px;
        }

        .team-name {
          color: #9baabd;
        }

        .points-value {
          color: #00eaff;
          font-size: 17px;
          font-weight: 900;
        }

        .wins-value {
          color: #ffd166;
          font-weight: 800;
        }

        .standings-message {
          padding: 45px 20px;
          text-align: center;
          background: #101827;
          border: 1px solid #263447;
          border-radius: 12px;
          color: #9baabd;
        }

        .standings-message strong {
          display: block;
          color: #00eaff;
          font-size: 20px;
          margin-bottom: 12px;
        }

        .standings-footer {
          margin-top: 20px;
          color: #718096;
          font-size: 11px;
          letter-spacing: 1px;
        }

        @media(max-width: 600px) {

          .standings-page {
            padding: 100px 5% 50px;
          }

          .standings-table td,
          .standings-table th {
            padding: 14px;
          }

          .standings-title {
            font-size: 36px;
          }

        }

      `}</style>

      {/* HEADER */}

      <div className="standings-header">

        <div>

          <div className="standings-tag">
            FORMULA X // CHAMPIONSHIP DATA
          </div>

          <h1 className="standings-title">
            CHAMPIONSHIP <span>STANDINGS</span>
          </h1>

          <p className="standings-description">
            Track driver and team championship performance.
          </p>

        </div>

        <select
          className="standings-year"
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

      {/* TABS */}

      <div className="standings-tabs">

        <button
          className={`standings-tab ${
            activeTab === "drivers" ? "active" : ""
          }`}
          onClick={() => setActiveTab("drivers")}
        >
          DRIVER CHAMPIONSHIP
        </button>

        <button
          className={`standings-tab ${
            activeTab === "constructors" ? "active" : ""
          }`}
          onClick={() => setActiveTab("constructors")}
        >
          TEAM CHAMPIONSHIP
        </button>

      </div>

      {/* API STATUS */}

      <div className="standings-status">
        ● JOLPICA DATABASE // {loading ? "FETCHING DATA..." : "CONNECTED"}
      </div>

      {/* LOADING */}

      {loading ? (

        <div className="standings-message">
          <strong>LOADING CHAMPIONSHIP DATA...</strong>
          Fetching official championship records.
        </div>

      ) : error ? (

        <div className="standings-message">
          <strong>CONNECTION ERROR</strong>
          {error}
        </div>

      ) : currentData.length === 0 ? (

        <div className="standings-message">
          <strong>NO STANDINGS AVAILABLE</strong>
          No championship records found for {year}.
        </div>

      ) : (

        <div className="standings-table-wrapper">

          <table className="standings-table">

            <thead>

              <tr>

                <th>POS</th>

                <th>
                  {activeTab === "drivers" ? "DRIVER" : "TEAM"}
                </th>

                {activeTab === "drivers" && (
                  <th>TEAM</th>
                )}

                <th>POINTS</th>
                <th>WINS</th>

              </tr>

            </thead>

            <tbody>

              {currentData.map((item, index) => (

                <tr
                  key={
                    activeTab === "drivers"
                      ? item.driver.id
                      : item.team.id
                  }
                >

                  <td>

                    <span
                      className={`position-number ${
                        index === 0 ? "champion-position" : ""
                      }`}
                    >
                      {String(item.position).padStart(2, "0")}
                    </span>

                  </td>

                  <td>

                    <span className="competitor-name">

                      {activeTab === "drivers"
                        ? item.driver.name
                        : item.team.name}

                    </span>

                    <span className="competitor-subtitle">

                      {activeTab === "drivers"
                        ? item.driver.nationality
                        : item.team.nationality}

                    </span>

                  </td>

                  {activeTab === "drivers" && (

                    <td className="team-name">
                      {item.team}
                    </td>

                  )}

                  <td>

                    <span className="points-value">
                      {item.points}
                    </span>

                  </td>

                  <td>

                    <span className="wins-value">
                      {item.wins}
                    </span>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      )}

      {/* FOOTER */}

      <div className="standings-footer">
        DATA SOURCE: JOLPICA F1 API // SEASON {year}
      </div>

    </div>
  );
}

export default Standings;