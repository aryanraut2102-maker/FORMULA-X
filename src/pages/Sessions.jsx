import { useEffect, useState } from "react";

const API_URL = "https://formula-x-ozz0.onrender.com/api/f1";

function Sessions() {
  const [sessions, setSessions] = useState([]);
  const [year, setYear] = useState(2026);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_URL}/sessions?year=${year}`
        );

        if (!response.ok) {
          throw new Error("Unable to fetch F1 sessions");
        }

        const data = await response.json();

        if (!data.success) {
          throw new Error("Session data unavailable");
        }

        setSessions(data.sessions || []);
      } catch (err) {
        setError(err.message);
        setSessions([]);
      } finally {
        setLoading(false);
      }
    };

    fetchSessions();
  }, [year]);

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    return new Date(date).toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  return (
    <div className="sessions-page">

      <style>{`
        .sessions-page {
          min-height: 100vh;
          padding: 120px 6% 70px;
          color: white;
          background:
            radial-gradient(circle at 10% 10%, #102d45, transparent 35%),
            radial-gradient(circle at 90% 80%, #24113b, transparent 35%),
            #050810;
        }

        .sessions-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 20px;
          margin-bottom: 35px;
        }

        .sessions-tag {
          color: #00eaff;
          font-size: 12px;
          letter-spacing: 5px;
          font-weight: 800;
        }

        .sessions-title {
          font-size: clamp(35px, 6vw, 65px);
          font-weight: 900;
          margin: 12px 0;
        }

        .sessions-title span {
          color: #00eaff;
        }

        .sessions-description {
          color: #9baabd;
          font-size: 14px;
        }

        .sessions-year {
          padding: 14px 20px;
          color: #00eaff;
          background: #101b2a;
          border: 1px solid #00eaff;
          border-radius: 8px;
          outline: none;
        }

        .sessions-status {
          color: #00eaff;
          font-size: 12px;
          letter-spacing: 2px;
          margin-bottom: 25px;
        }

        .sessions-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(270px, 1fr));
          gap: 20px;
        }

        .session-card {
          padding: 25px;
          background: linear-gradient(145deg, #111d2d, #090e19);
          border: 1px solid rgba(0, 234, 255, 0.2);
          border-radius: 12px;
          transition: 0.3s ease;
        }

        .session-card:hover {
          transform: translateY(-6px);
          border-color: #00eaff;
          box-shadow: 0 0 25px rgba(0, 234, 255, 0.15);
        }

        .session-type {
          color: #00eaff;
          font-size: 11px;
          letter-spacing: 3px;
          font-weight: 800;
        }

        .session-name {
          font-size: 23px;
          font-weight: 800;
          margin: 20px 0 10px;
        }

        .session-detail {
          color: #9baabd;
          font-size: 13px;
          margin-top: 9px;
        }

        .session-date {
          margin-top: 20px;
          padding-top: 15px;
          border-top: 1px solid #263447;
          font-size: 13px;
          color: white;
        }

        .sessions-message {
          padding: 45px 20px;
          text-align: center;
          background: #101827;
          border: 1px solid #263447;
          border-radius: 12px;
          color: #aab8ca;
        }

        .sessions-message strong {
          display: block;
          color: #00eaff;
          font-size: 20px;
          margin-bottom: 12px;
        }
      `}</style>

      <div className="sessions-heading">

        <div>
          <div className="sessions-tag">
            FORMULA X // SESSION DATA
          </div>

          <h1 className="sessions-title">
            F1 <span>SESSIONS</span>
          </h1>

          <p className="sessions-description">
            Explore practice, qualifying, sprint and race sessions.
          </p>
        </div>

        <select
          className="sessions-year"
          value={year}
          onChange={(e) => setYear(Number(e.target.value))}
        >
          {[2026, 2025, 2024, 2023].map((y) => (
            <option key={y} value={y}>
              Season {y}
            </option>
          ))}
        </select>

      </div>

      <div className="sessions-status">
        ● OPENF1 DATABASE // {loading ? "CONNECTING..." : "DATA LOADED"}
      </div>

      {loading ? (

        <div className="sessions-message">
          <strong>LOADING SESSIONS...</strong>
          Fetching Formula 1 session data.
        </div>

      ) : error ? (

        <div className="sessions-message">
          <strong>CONNECTION ERROR</strong>
          {error}
        </div>

      ) : sessions.length === 0 ? (

        <div className="sessions-message">
          <strong>NO SESSIONS FOUND</strong>
          No sessions available for this season.
        </div>

      ) : (

        <div className="sessions-grid">

          {sessions.map((session, index) => (

            <div
              className="session-card"
              key={session.session_key || index}
            >

              <div className="session-type">
                SESSION {String(index + 1).padStart(2, "0")}
              </div>

              <h2 className="session-name">
                {session.session_name || "F1 Session"}
              </h2>

              <div className="session-detail">
                {session.meeting_name || "Grand Prix"}
              </div>

              <div className="session-detail">
                {session.circuit_short_name || "Circuit unavailable"}
              </div>

              <div className="session-detail">
                {session.country_name || "International"}
              </div>

              <div className="session-date">
                {formatDate(session.date_start)}
              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default Sessions;