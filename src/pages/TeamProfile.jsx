import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const initialTeamData = [
  { id: "mclaren", name: "McLaren", color: "#ff8000", base: "Woking, United Kingdom", country: "United Kingdom", image: "mclaren.png", drivers: ["Lando Norris", "Oscar Piastri"] },
  { id: "ferrari", name: "Ferrari", color: "#ff1744", base: "Maranello, Italy", country: "Italy", image: "ferrari.png", drivers: ["Lewis Hamilton", "Charles Leclerc"] },
  { id: "mercedes", name: "Mercedes", color: "#00e5d4", base: "Brackley, United Kingdom", country: "United Kingdom", image: "mercedes.png", drivers: ["George Russell", "Kimi Antonelli"] },
  { id: "redbull", name: "Red Bull Racing", color: "#3155ff", base: "Milton Keynes, United Kingdom", country: "Austria", image: "redbull.png", drivers: ["Max Verstappen", "Isack Hadjar"] },
  { id: "aston-martin", name: "Aston Martin", color: "#00a878", base: "Silverstone, United Kingdom", country: "United Kingdom", image: "aston-martin.png", drivers: ["Fernando Alonso", "Lance Stroll"] },
  { id: "williams", name: "Williams", color: "#168cff", base: "Grove, United Kingdom", country: "United Kingdom", image: "williams.png", drivers: ["Carlos Sainz", "Alex Albon"] },
  { id: "haas", name: "Haas", color: "#eeeeee", base: "Kannapolis, United States", country: "United States", image: "haas.png", drivers: ["Esteban Ocon", "Oliver Bearman"] },
  { id: "audi", name: "Audi", color: "#e52b35", base: "Germany", country: "Germany", image: "audi.png", drivers: ["Nico Hulkenberg", "Gabriel Bortoleto"] },
  { id: "alpine", name: "Alpine", color: "#ff70b5", base: "Enstone, United Kingdom", country: "France", image: "alpine.png", drivers: ["Pierre Gasly", "Franco Colapinto"] },
  { id: "racing-bulls", name: "Racing Bulls", color: "#6b9fff", base: "Faenza, Italy", country: "Italy", image: "racing-bulls.png", drivers: ["Liam Lawson", "Arvid Lindblad"] },
  { id: "cadillac", name: "Cadillac", color: "#d6b66a", base: "United States", country: "United States", image: "cadillac.png", drivers: ["Sergio Perez", "Valtteri Bottas"] }
];

const driverNumbers = {
  "Lando Norris": 1,
  "Oscar Piastri": 81,
  "Lewis Hamilton": 44,
  "Charles Leclerc": 16,
  "George Russell": 63,
  "Kimi Antonelli": 12,
  "Max Verstappen": 3,
  "Isack Hadjar": 6,
  "Fernando Alonso": 14,
  "Lance Stroll": 18,
  "Carlos Sainz": 55,
  "Alex Albon": 23,
  "Esteban Ocon": 31,
  "Oliver Bearman": 87,
  "Nico Hulkenberg": 27,
  "Gabriel Bortoleto": 5,
  "Pierre Gasly": 10,
  "Franco Colapinto": 43,
  "Liam Lawson": 30,
  "Arvid Lindblad": 41,
  "Sergio Perez": 11,
  "Valtteri Bottas": 77
};

const driverImages = {
  "Lando Norris": "lando-norris.png",
  "Oscar Piastri": "oscar-piastri.png",
  "Lewis Hamilton": "lewis-hamilton.png",
  "Charles Leclerc": "charles-leclerc.png",
  "George Russell": "george-russell.png",
  "Kimi Antonelli": "kimi-antonelli.png",
  "Max Verstappen": "max-verstappen.png",
  "Isack Hadjar": "isack-hadjar.png",
  "Fernando Alonso": "fernando-alonso.png",
  "Lance Stroll": "lance-stroll.png",
  "Carlos Sainz": "carlos-sainz.png",
  "Alex Albon": "alex-albon.png",
  "Esteban Ocon": "esteban-ocon.png",
  "Oliver Bearman": "oliver-bearman.png",
  "Nico Hulkenberg": "nico-hulkenberg.png",
  "Gabriel Bortoleto": "gabriel-bortoleto.png",
  "Pierre Gasly": "pierre-gasly.png",
  "Franco Colapinto": "franco-colapinto.png",
  "Liam Lawson": "liam-lawson.png",
  "Arvid Lindblad": "arvid-lindblad.png",
  "Sergio Perez": "sergio-perez.png",
  "Valtteri Bottas": "valtteri-bottas.png"
};

function TeamProfile() {
  const { id } = useParams();

  const [teamData, setTeamData] = useState(initialTeamData);
  const [apiStatus, setApiStatus] = useState("CONNECTING");

  // FETCH TEAM DATA FROM BACKEND
  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const response = await fetch(
          `https://formula-x-ozz0.onrender.com/api/teams/${id}`
        );

        if (!response.ok) {
          throw new Error("Team API connection failed");
        }

        const data = await response.json();

        if (!data.success || !data.team) {
          throw new Error("Invalid Team API response");
        }

        const apiTeam = data.team;

        setTeamData((previousTeams) =>
          previousTeams.map((localTeam) =>
            localTeam.id === id
              ? {
                  ...localTeam,
                  ...apiTeam,
                  color: localTeam.color,
                  image: localTeam.image,
                  base: localTeam.base,
                  country: localTeam.country
                }
              : localTeam
          )
        );

        setApiStatus("ONLINE");

        console.log("Team Profile API Connected:", data);

      } catch (error) {
        console.error("Team Profile API Error:", error);
        setApiStatus("OFFLINE");
      }
    };

    fetchTeam();
  }, [id]);

  const team = teamData.find((item) => item.id === id);

  if (!team) {
    return (
      <div className="fx-team-profile">
        <h1>TEAM NOT FOUND</h1>
        <Link to="/teams" className="fx-team-back">
          BACK TO TEAMS
        </Link>
      </div>
    );
  }

  return (
    <div
      className="fx-team-profile"
      style={{ "--team-color": team.color }}
    >

      <Link to="/teams" className="fx-team-back">
        ← BACK TO TEAMS
      </Link>

      <div className="fx-team-profile-card">

        <div className="fx-team-top">
          <span>FORMULA X // TEAM PROFILE</span>
          <span>● CONSTRUCTOR DATABASE</span>
        </div>

        <div className="fx-team-api-status">
          DATABASE: {apiStatus}
        </div>

        <div className="fx-team-top-content">

          <div className="fx-team-info">

            <p className="fx-team-label">
              CONSTRUCTOR PROFILE
            </p>

            <h1>{team.name}</h1>

            <p className="fx-team-description">
              Explore the constructor, headquarters and driver lineup of {team.name}.
            </p>

            <div className="fx-team-number">
              <span>COUNTRY</span>
              <h2>{team.country.toUpperCase()}</h2>
            </div>

            <div className="fx-team-number">
              <span>TEAM BASE</span>
              <h2>{team.base.toUpperCase()}</h2>
            </div>

          </div>

          <div className="fx-team-image-box">
            <img
              src={`/images/teams/${team.image}`}
              alt={`${team.name} F1 Car`}
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          </div>

        </div>
      </div>

      <h2 className="fx-team-section-title">
        CONSTRUCTOR <span>INFORMATION</span>
      </h2>

      <div className="fx-team-details-grid">

        <div className="fx-team-detail">
          <span>TEAM NAME</span>
          <h3>{team.name}</h3>
        </div>

        <div className="fx-team-detail">
          <span>HEADQUARTERS</span>
          <h3>{team.base}</h3>
        </div>

        <div className="fx-team-detail">
          <span>NATIONALITY</span>
          <h3>{team.country}</h3>
        </div>

        <div className="fx-team-detail">
          <span>DRIVER COUNT</span>
          <h3>{team.drivers.length.toString().padStart(2, "0")}</h3>
        </div>

      </div>

      <h2 className="fx-team-section-title">
        DRIVER <span>LINEUP</span>
      </h2>

      <div className="fx-team-drivers">

        {team.drivers.map((driver, index) => {
          const number = driverNumbers[driver];
          const image = driverImages[driver];

          return (
            <div className="fx-team-driver-card" key={driver}>

              <div className="fx-driver-photo-box">

                <img
                  src={`/images/drivers/${image || ""}`}
                  alt={driver}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";

                    const fallback = document.createElement("div");
                    fallback.className = "fx-driver-photo-fallback";
                    fallback.textContent = driver.charAt(0);

                    e.currentTarget.parentElement.appendChild(fallback);
                  }}
                />

              </div>

              <div className="fx-driver-card-info">

                <span className="fx-driver-label">
                  DRIVER 0{index + 1}
                </span>

                <h3>{driver}</h3>

                <p>{team.name}</p>

                <div className="fx-driver-racing-number">
                  RACING NUMBER: {number ?? "N/A"}
                </div>

                {number !== undefined && (
                  <Link
                    to={`/driver/${number}`}
                    className="fx-view-driver-btn"
                  >
                    VIEW DRIVER PROFILE ↗
                  </Link>
                )}

              </div>

            </div>
          );
        })}

      </div>

      <div className="fx-team-footer">
        FORMULA X // {team.name.toUpperCase()} // 2026
      </div>

    </div>
  );
}

export default TeamProfile;
