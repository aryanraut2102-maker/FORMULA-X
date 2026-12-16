import { useEffect, useState } from "react";

const API_URL = "https://formula-x-ozz0.onrender.com/api/f1";

function RaceCalendar() {
  const [races, setRaces] = useState([]);
  const [year, setYear] = useState(2026);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRaces = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_URL}/meetings?year=${year}`
        );

        if (!response.ok) {
          throw new Error("Unable to fetch race calendar");
        }

        const data = await response.json();

        if (!data.success) {
          throw new Error("Race calendar data unavailable");
        }

        setRaces(data.meetings || []);
      } catch (err) {
        setError(err.message);
        setRaces([]);
      } finally {
        setLoading(false);
      }
    };

    fetchRaces();
  }, [year]);

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="race-calendar-page">
      <style>{`
        .race-calendar-page {
          min-height: 100vh;
          padding: 120px 6% 70px;
          color: #ffffff;
          background:
            radial-gradient(circle at 10% 10%, #102d45 0%, transparent 35%),
            radial-gradient(circle at 90% 70%, #24113b 0%, transparent 35%),
            #050810;
        }

        .calendar-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 25px;
          margin-bottom: 45px;
        }

        .calendar-tag {
          color: #00eaff;
          letter-spacing: 5px;
          font-size: 12px;
          font-weight: 800;
        }

        .calendar-title {
          font-size: clamp(35px, 6vw, 65px);
          font-weight: 900;
          margin: 12px 0;
          letter-spacing: -2px;
        }

        .calendar-title span {
          color: #00eaff;
        }

        .calendar-subtitle {
          color: #9baabd;
          font-size: 14px;
        }

        .calendar-year {
          padding: 14px 22px;
          color: #00eaff;
          background: #101b2a;
          border: 1px solid #00eaff;
          border-radius: 8px;
          font-size: 15px;
          outline: none;
        }

        .calendar-status {
          color: #00eaff;
          font-size: 12px;
          letter-spacing: 2px;
          margin-bottom: 25px;
        }

        .race-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 22px;
        }

        .race-card {
          position: relative;
          overflow: hidden;
          padding: 25px;
          min-height: 205px;
          border: 1px solid rgba(0, 234, 255, 0.2);
          border-radius: 12px;
          background: linear-gradient(145deg, #111d2d, #090e19);
          transition: 0.3s ease;
        }

        .race-card:hover {
          transform: translateY(-7px);
          border-color: #00eaff;
          box-shadow: 0 0 25px rgba(0, 234, 255, 0.15);
        }

        .race-round {
          color: #00eaff;
          font-size: 11px;
          letter-spacing: 3px;
          font-weight: 800;
        }

        .race-name {
          font-size: 23px;
          font-weight: 800;
          margin: 22px 0 8px;
        }

        .race-location {
          color: #9baabd;
          font-size: 13px;
        }

        .race-date {
          margin-top: 25px;
          padding-top: 15px;
          border-top: 1px solid #263447;
          color: #ffffff;
          font-size: 13px;
        }

        .race-country {
          color: #00eaff;
          margin-top: 8px;
          font-size: 11px;
          letter-spacing: 2px;
        }

        .calendar-message {
          padding: 45px 20px;
          text-align: center;
          color: #aab8ca;
          background: #101827;
          border: 1px solid #263447;
          border-radius: 12px;
        }

        .calendar-message strong {
          display: block;
          color: #00eaff;
          font-size: 20px;
          margin-bottom: 12px;
        }

        @media (max-width: 600px) {
          .race-calendar-page {
            padding: 100px 5% 50px;
          }

          .calendar-header {
            align-items: flex-start;
          }
        }
      `}</style>

      <div className="calendar-header">
        <div>
          <div className="calendar-tag">FORMULA X // RACE DATA</div>

          <h1 className="calendar-title">
            RACE <span>CALENDAR</span>
          </h1>

          <p className="calendar-subtitle">
            Explore Formula 1 race weekends around the world.
          </p>
        </div>

        <select
          className="calendar-year"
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

      <div className="calendar-status">
        ● OPENF1 DATABASE // {loading ? "CONNECTING..." : "DATA LOADED"}
      </div>

      {loading ? (
        <div className="calendar-message">
          <strong>LOADING RACE CALENDAR...</strong>
          Fetching race information from OpenF1.
        </div>
      ) : error ? (
        <div className="calendar-message">
          <strong>CONNECTION ERROR</strong>
          {error}
          <p>Check whether your backend server is running.</p>
        </div>
      ) : races.length === 0 ? (
        <div className="calendar-message">
          <strong>NO RACES FOUND</strong>
          No race meetings are available for this season.
        </div>
      ) : (
        <div className="race-grid">
          {races.map((race, index) => (
            <div className="race-card" key={race.meeting_key || index}>
              <div className="race-round">
                ROUND {String(index + 1).padStart(2, "0")}
              </div>

              <h2 className="race-name">
                {race.meeting_name}
              </h2>

              <div className="race-location">
                {race.circuit_short_name || "F1 Circuit"}
                {race.location ? ` · ${race.location}` : ""}
              </div>

              <div className="race-country">
                {race.country_name || "INTERNATIONAL"}
              </div>

              <div className="race-date">
                {formatDate(race.date_start)}
                {race.date_end &&
                  ` — ${formatDate(race.date_end)}`}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default RaceCalendar;