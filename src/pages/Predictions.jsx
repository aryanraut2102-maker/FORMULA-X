import React, { useState } from "react";

const initialPredictions = [
  { name: "Max Verstappen", team: "Red Bull Racing", probability: 92, points: 95, color: "#3155ff", number: 3 },
  { name: "Lando Norris", team: "McLaren", probability: 88, points: 90, color: "#ff8000", number: 1 },
  { name: "Charles Leclerc", team: "Ferrari", probability: 81, points: 85, color: "#ff1744", number: 16 },
  { name: "Oscar Piastri", team: "McLaren", probability: 76, points: 80, color: "#ff8000", number: 81 },
  { name: "Lewis Hamilton", team: "Ferrari", probability: 70, points: 75, color: "#ff1744", number: 44 }
];

const teams = [
  { name: "McLaren", probability: 94, color: "#ff8000" },
  { name: "Ferrari", probability: 87, color: "#ff1744" },
  { name: "Red Bull Racing", probability: 83, color: "#3155ff" },
  { name: "Mercedes", probability: 76, color: "#00e5d4" },
  { name: "Aston Martin", probability: 65, color: "#00a878" }
];

function Predictions() {
  const [predictions, setPredictions] = useState(initialPredictions);
  const [race, setRace] = useState("Monaco Grand Prix");
  const [loading, setLoading] = useState(false);
  const [updated, setUpdated] = useState(false);

  const generatePrediction = () => {
    setLoading(true);
    setUpdated(false);

    setTimeout(() => {
      const shuffled = [...initialPredictions]
        .map((driver) => ({
          ...driver,
          probability: Math.floor(Math.random() * 25) + 70
        }))
        .sort((a, b) => b.probability - a.probability);

      setPredictions(shuffled);
      setLoading(false);
      setUpdated(true);
    }, 1200);
  };

  const podium = predictions.slice(0, 3);

  return (
    <div className="predictions-page">

      {/* HEADER */}
      <div className="predictions-header">
        <p>// FORMULA X INTELLIGENCE SYSTEM</p>
        <h1>AI RACE <span>PREDICTIONS</span></h1>
        <p>ANALYZE. PREDICT. DOMINATE.</p>
      </div>

      {/* RACE SELECTOR */}
      <div className="prediction-selector">

        <div>
          <span>SELECT GRAND PRIX</span>

          <select
            value={race}
            onChange={(e) => setRace(e.target.value)}
          >
            <option>Monaco Grand Prix</option>
            <option>British Grand Prix</option>
            <option>Italian Grand Prix</option>
            <option>Japanese Grand Prix</option>
            <option>Abu Dhabi Grand Prix</option>
          </select>
        </div>

        <button
          className="predict-button"
          onClick={generatePrediction}
          disabled={loading}
        >
          {loading ? "ANALYZING..." : "GENERATE PREDICTION ↗"}
        </button>

      </div>

      {updated && (
        <div className="prediction-notice">
          DEMO PREDICTION GENERATED — ILLUSTRATIVE RESULTS ONLY
        </div>
      )}

      {/* PODIUM */}
      <section className="prediction-section">

        <div className="prediction-section-title">
          <p>// PROJECTED RACE RESULT</p>
          <h2>EXPECTED <span>PODIUM</span></h2>
        </div>

        <div className="podium-grid">

          {podium.map((driver, index) => (
            <div
              className={`podium-card podium-${index + 1}`}
              key={driver.name}
              style={{ "--driver-color": driver.color }}
            >

              <span className="podium-position">
                P{index + 1}
              </span>

              <div className="podium-trophy">
                {index === 0 ? "🏆" : index === 1 ? "🥈" : "🥉"}
              </div>

              <h3>{driver.name}</h3>
              <p>{driver.team}</p>

              <div className="podium-probability">
                {driver.probability}%
              </div>

              <span>WIN PROBABILITY</span>

            </div>
          ))}

        </div>
      </section>

      {/* DRIVER PREDICTIONS */}
      <section className="prediction-section">

        <div className="prediction-section-title">
          <p>// PERFORMANCE FORECAST</p>
          <h2>DRIVER <span>PROBABILITY</span></h2>
        </div>

        <div className="prediction-driver-list">

          {predictions.map((driver, index) => (
            <div className="prediction-driver-card" key={driver.name}>

              <div className="prediction-rank">
                0{index + 1}
              </div>

              <div className="prediction-driver-info">
                <h3>{driver.name}</h3>
                <p>{driver.team} | #{driver.number}</p>
              </div>

              <div className="prediction-progress">
                <div className="prediction-progress-track">
                  <div
                    className="prediction-progress-fill"
                    style={{
                      width: `${driver.probability}%`,
                      background: driver.color
                    }}
                  />
                </div>
              </div>

              <div className="prediction-percentage">
                {driver.probability}%
              </div>

            </div>
          ))}

        </div>
      </section>

      {/* TEAM FORECAST */}
      <section className="prediction-section">

        <div className="prediction-section-title">
          <p>// CONSTRUCTOR INTELLIGENCE</p>
          <h2>TEAM <span>FORECAST</span></h2>
        </div>

        <div className="prediction-team-grid">

          {teams.map((team, index) => (
            <div className="prediction-team-card" key={team.name}>

              <div className="prediction-team-heading">
                <span>0{index + 1}</span>
                <span>{team.probability}%</span>
              </div>

              <h3>{team.name}</h3>

              <div className="prediction-progress-track">
                <div
                  className="prediction-progress-fill"
                  style={{
                    width: `${team.probability}%`,
                    background: team.color
                  }}
                />
              </div>

            </div>
          ))}

        </div>
      </section>

      {/* DISCLAIMER */}
      <div className="prediction-disclaimer">
        <h3>⚠ PREDICTION SYSTEM NOTICE</h3>
        <p>
          These are simulated demonstration predictions using sample
          probabilities. They are not generated by a trained AI model
          and are not based on live race data.
        </p>
      </div>

      <div className="predictions-footer">
        FORMULA X // RACE INTELLIGENCE // 2026
      </div>

    </div>
  );
}

export default Predictions;