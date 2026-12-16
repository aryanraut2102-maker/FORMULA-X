import React from "react";

const driverStats = [
  { name: "Max Verstappen", team: "Red Bull Racing", points: 395, wins: 9, color: "#3155ff" },
  { name: "Lando Norris", team: "McLaren", points: 374, wins: 7, color: "#ff8000" },
  { name: "Oscar Piastri", team: "McLaren", points: 356, wins: 6, color: "#ff8000" },
  { name: "Charles Leclerc", team: "Ferrari", points: 245, wins: 3, color: "#ff1744" },
  { name: "George Russell", team: "Mercedes", points: 235, wins: 2, color: "#00e5d4" },
  { name: "Lewis Hamilton", team: "Ferrari", points: 210, wins: 2, color: "#ff1744" }
];

const teamStats = [
  { name: "McLaren", points: 730, color: "#ff8000" },
  { name: "Ferrari", points: 455, color: "#ff1744" },
  { name: "Red Bull Racing", points: 420, color: "#3155ff" },
  { name: "Mercedes", points: 390, color: "#00e5d4" },
  { name: "Aston Martin", points: 180, color: "#00a878" }
];

function Analytics() {
  const maxPoints = Math.max(...driverStats.map((driver) => driver.points));

  return (
    <div className="analytics-page">

      {/* HEADER */}
      <div className="analytics-header">
        <p>// FORMULA X PERFORMANCE INTELLIGENCE</p>
        <h1>RACING <span>ANALYTICS</span></h1>
        <p>DATA. PERFORMANCE. PRECISION.</p>
      </div>

      {/* OVERVIEW */}
      <div className="analytics-overview">

        <div className="analytics-box">
          <span>TOTAL DRIVERS</span>
          <h2>20</h2>
          <p>GRID DATABASE</p>
        </div>

        <div className="analytics-box">
          <span>CONSTRUCTORS</span>
          <h2>11</h2>
          <p>TEAM DATABASE</p>
        </div>

        <div className="analytics-box">
          <span>RACE EVENTS</span>
          <h2>24</h2>
          <p>SEASON OVERVIEW</p>
        </div>

        <div className="analytics-box">
          <span>TOP DRIVER</span>
          <h2>01</h2>
          <p>PERFORMANCE RANK</p>
        </div>

      </div>

      {/* DRIVER PERFORMANCE */}
      <section className="analytics-section">

        <div className="analytics-section-heading">
          <div>
            <p>// DRIVER DATA</p>
            <h2>DRIVER <span>PERFORMANCE</span></h2>
          </div>
          <span className="analytics-live">● DEMO DATA</span>
        </div>

        <div className="driver-performance-list">

          {driverStats.map((driver, index) => (
            <div className="performance-card" key={driver.name}>

              <div className="performance-rank">
                {String(index + 1).padStart(2, "0")}
              </div>

              <div className="performance-driver">
                <h3>{driver.name}</h3>
                <p>{driver.team}</p>
              </div>

              <div className="performance-bar-container">
                <div className="performance-bar">
                  <div
                    className="performance-bar-fill"
                    style={{
                      width: `${(driver.points / maxPoints) * 100}%`,
                      background: driver.color
                    }}
                  />
                </div>
              </div>

              <div className="performance-points">
                <h3>{driver.points}</h3>
                <span>POINTS</span>
              </div>

              <div className="performance-wins">
                <h3>{driver.wins}</h3>
                <span>WINS</span>
              </div>

            </div>
          ))}

        </div>
      </section>

      {/* TEAM PERFORMANCE */}
      <section className="analytics-section">

        <div className="analytics-section-heading">
          <div>
            <p>// CONSTRUCTOR DATA</p>
            <h2>TEAM <span>CHAMPIONSHIP</span></h2>
          </div>
        </div>

        <div className="team-performance-grid">

          {teamStats.map((team, index) => (
            <div className="team-performance-card" key={team.name}>

              <div className="team-performance-top">
                <span>0{index + 1}</span>
                <span>{team.points} PTS</span>
              </div>

              <h3>{team.name}</h3>

              <div className="team-performance-bar">
                <div
                  style={{
                    width: `${(team.points / 730) * 100}%`,
                    background: team.color
                  }}
                />
              </div>

            </div>
          ))}

        </div>
      </section>

      {/* RACE STATISTICS */}
      <section className="analytics-section">

        <div className="analytics-section-heading">
          <div>
            <p>// RACE INTELLIGENCE</p>
            <h2>RACE <span>STATISTICS</span></h2>
          </div>
        </div>

        <div className="race-stat-grid">

          <div className="race-stat-card">
            <span>FASTEST LAP</span>
            <h2>1:32.608</h2>
            <p>DEMO RECORD</p>
          </div>

          <div className="race-stat-card">
            <span>TOP SPEED</span>
            <h2>328 KM/H</h2>
            <p>PERFORMANCE DATA</p>
          </div>

          <div className="race-stat-card">
            <span>RACE DISTANCE</span>
            <h2>305 KM</h2>
            <p>STANDARD GRAND PRIX APPROX.</p>
          </div>

          <div className="race-stat-card">
            <span>GRID SIZE</span>
            <h2>22</h2>
            <p>DRIVER DATABASE</p>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <div className="analytics-footer">
        FORMULA X // PERFORMANCE INTELLIGENCE // 2026
      </div>

    </div>
  );
}

export default Analytics;