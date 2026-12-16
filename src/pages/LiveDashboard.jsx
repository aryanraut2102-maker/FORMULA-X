import { useEffect, useState } from "react";

const API_URL = "https://formula-x-ozz0.onrender.com/api/f1";

function LiveDashboard() {
  const [sessions, setSessions] = useState([]);
  const [selectedYear, setSelectedYear] = useState(2026);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_URL}/sessions?year=${selectedYear}`
        );

        if (!response.ok) {
          throw new Error("Unable to fetch F1 sessions");
        }

        const data = await response.json();

        setSessions(data.sessions || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchSessions();
  }, [selectedYear]);

  const formatDate = (date) => {
    if (!date) return "DATE UNAVAILABLE";

    return new Date(date).toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="live-dashboard">

      <style>{`

        .live-dashboard {
          min-height: 100vh;
          padding: 125px 6% 80px;
          background:
            radial-gradient(circle at 10% 10%, #102d45, transparent 35%),
            radial-gradient(circle at 90% 80%, #24113b, transparent 35%),
            #050810;
          color: white;
        }

        .live-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 20px;
          margin-bottom: 40px;
        }

        .live-tag {
          color: #00eaff;
          font-size: 12px;
          letter-spacing: 5px;
          font-weight: 800;
        }

        .live-title {
          font-size: clamp(38px, 6vw, 65px);
          font-weight: 900;
          margin: 12px 0;
        }

        .live-title span {
          color: #00eaff;
        }

        .live-description {
          color: #9baabd;
          font-size: 14px;
        }

        .live-year {
          padding: 14px 20px;
          background: #101b2a;
          color: #00eaff;
          border: 1px solid #00eaff;
          border-radius: 7px;
        }

        .live-status {
          color: #00eaff;
          font-size: 12px;
          letter-spacing: 2px;
          margin-bottom: 30px;
        }

        .live-indicator {
          display: inline-block;
          width: 8px;
          height: 8px;
          background: #00ffae;
          border-radius: 50%;
          margin-right: 8px;
          box-shadow: 0 0 12px #00ffae;
        }

        .live-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          margin-bottom: 35px;
        }

        .live-stat-card {
          padding: 25px;
          background: #0b1220;
          border: 1px solid rgba(0,234,255,0.2);
          border-radius: 12px;
        }

        .live-stat-card span {
          color: #8294aa;
          font-size: 11px;
          letter-spacing: 2px;
        }

        .live-stat-card h2 {
          color: #00eaff;
          font-size: 32px;
          margin-top: 12px;
        }

        .session-heading {
          color: #00eaff;
          font-size: 15px;
          letter-spacing: 3px;
          margin-bottom: 20px;
        }

        .session-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
        }

        .session-card {
          padding: 25px;
          background: #0b1220;
          border: 1px solid #263447;
          border-radius: 12px;
          transition: 0.3s;
        }

        .session-card:hover {
          border-color: #00eaff;
          transform: translateY(-4px);
          box-shadow: 0 0 20px rgba(0,234,255,0.1);
        }

        .session-round {
          color: #00eaff;
          font-size: 11px;
          letter-spacing: 2px;
        }

        .session-card h3 {
          font-size: 22px;
          margin: 15px 0;
        }

        .session-card p {
          color: #9baabd;
          font-size: 13px;
          margin: 8px 0;
        }

        .session-type {
          display: inline-block;
          padding: 7px 12px;
          margin-top: 12px;
          color: #00eaff;
          background: rgba(0,234,255,0.08);
          border: 1px solid rgba(0,234,255,0.3);
          border-radius: 5px;
          font-size: 10px;
          letter-spacing: 1px;
        }

        .live-message {
          padding: 40px;
          text-align: center;
          background: #0b1220;
          border: 1px solid #263447;
          border-radius: 12px;
          color: #9baabd;
        }

        .live-message h2 {
          color: #00eaff;
          margin-bottom: 12px;
        }

        @media(max-width: 750px) {
          .live-stats,
          .session-grid {
            grid-template-columns: 1fr;
          }

          .live-dashboard {
            padding: 110px 5% 50px;
          }
        }

      `}</style>

      {/* HEADER */}

      <div className="live-header">

        <div>
          <div className="live-tag">
            FORMULA X // DATA CENTER
          </div>

          <h1 className="live-title">
            LIVE <span>F1 DATA</span>
          </h1>

          <p className="live-description">
            Formula One session intelligence and racing information.
          </p>
        </div>

        <select
          className="live-year"
          value={selectedYear}
          onChange={(e) => setSelectedYear(Number(e.target.value))}
        >
          {[2026, 2025, 2024, 2023].map((year) => (
            <option key={year} value={year}>
              SEASON {year}
            </option>
          ))}
        </select>

      </div>

      <div className="live-status">
        <span className="live-indicator"></span>
        OPENF1 DATA CONNECTION // SESSION DATABASE
      </div>

      {/* STATISTICS */}

      <div className="live-stats">

        <div className="live-stat-card">
          <span>TOTAL SESSIONS</span>
          <h2>{sessions.length}</h2>
        </div>

        <div className="live-stat-card">
          <span>SEASON</span>
          <h2>{selectedYear}</h2>
        </div>

        <div className="live-stat-card">
          <span>DATA SOURCE</span>
          <h2>OPENF1</h2>
        </div>

      </div>

      <h2 className="session-heading">
        SESSION DATABASE
      </h2>

      {loading ? (

        <div className="live-message">
          <h2>LOADING DATA...</h2>
          Fetching Formula One sessions.
        </div>

      ) : error ? (

        <div className="live-message">
          <h2>CONNECTION ERROR</h2>
          {error}
        </div>

      ) : sessions.length === 0 ? (

        <div className="live-message">
          <h2>NO SESSIONS FOUND</h2>
          No session data available for this season.
        </div>

      ) : (

        <div className="session-grid">

          {sessions.map((session, index) => (

            <div
              className="session-card"
              key={session.session_key || index}
            >

              <span className="session-round">
                SESSION {String(index + 1).padStart(2, "0")}
              </span>

              <h3>
                {session.session_name || "Formula 1 Session"}
              </h3>

              <p>
                <strong>EVENT:</strong>{" "}
                {session.meeting_name || "Unknown Event"}
              </p>

              <p>
                <strong>CIRCUIT:</strong>{" "}
                {session.circuit_short_name || "Unknown Circuit"}
              </p>

              <p>
                <strong>COUNTRY:</strong>{" "}
                {session.country_name || "Unknown"}
              </p>

              <p>
                <strong>START:</strong>{" "}
                {formatDate(session.date_start)}
              </p>

              <span className="session-type">
                {session.session_type || "SESSION"}
              </span>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default LiveDashboard;