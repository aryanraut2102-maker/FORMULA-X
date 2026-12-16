import { useParams, Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const initialDriverData = [
  { name: "Max Verstappen", team: "Red Bull Racing", number: 3, color: "#3155ff", country: "Netherlands", wins: 63, podiums: 112, championships: 4, image: "max-verstappen.png" },
  { name: "Lewis Hamilton", team: "Ferrari", number: 44, color: "#ff1744", country: "United Kingdom", wins: 105, podiums: 202, championships: 7, image: "lewis-hamilton.png" },
  { name: "Charles Leclerc", team: "Ferrari", number: 16, color: "#ff1744", country: "Monaco", wins: 8, podiums: 50, championships: 0, image: "charles-leclerc.png" },
  { name: "Lando Norris", team: "McLaren", number: 1, color: "#ff8000", country: "United Kingdom", wins: 5, podiums: 26, championships: 0, image: "lando-norris.png" },
  { name: "Oscar Piastri", team: "McLaren", number: 81, color: "#ff8000", country: "Australia", wins: 9, podiums: 26, championships: 0, image: "oscar-piastri.png" },
  { name: "George Russell", team: "Mercedes", number: 63, color: "#00e5d4", country: "United Kingdom", wins: 5, podiums: 21, championships: 0, image: "george-russell.png" },
  { name: "Kimi Antonelli", team: "Mercedes", number: 12, color: "#00e5d4", country: "Italy", wins: 0, podiums: 0, championships: 0, image: "kimi-antonelli.png" },
  { name: "Fernando Alonso", team: "Aston Martin", number: 14, color: "#00a878", country: "Spain", wins: 32, podiums: 106, championships: 2, image: "fernando-alonso.png" },
  { name: "Carlos Sainz", team: "Williams", number: 55, color: "#168cff", country: "Spain", wins: 4, podiums: 27, championships: 0, image: "carlos-sainz.png" },
  { name: "Alex Albon", team: "Williams", number: 23, color: "#168cff", country: "Thailand", wins: 0, podiums: 2, championships: 0, image: "alex-albon.png" },
  { name: "Pierre Gasly", team: "Alpine", number: 10, color: "#ff70b5", country: "France", wins: 1, podiums: 5, championships: 0, image: "pierre-gasly.png" },
  { name: "Franco Colapinto", team: "Alpine", number: 43, color: "#ff70b5", country: "Argentina", wins: 0, podiums: 0, championships: 0, image: "franco-colapinto.png" },
  { name: "Nico Hulkenberg", team: "Audi", number: 27, color: "#e52b35", country: "Germany", wins: 0, podiums: 1, championships: 0, image: "nico-hulkenberg.png" },
  { name: "Gabriel Bortoleto", team: "Audi", number: 5, color: "#e52b35", country: "Brazil", wins: 0, podiums: 0, championships: 0, image: "gabriel-bortoleto.png" },
  { name: "Esteban Ocon", team: "Haas", number: 31, color: "#eeeeee", country: "France", wins: 1, podiums: 4, championships: 0, image: "esteban-ocon.png" },
  { name: "Oliver Bearman", team: "Haas", number: 87, color: "#eeeeee", country: "United Kingdom", wins: 0, podiums: 0, championships: 0, image: "oliver-bearman.png" },
  { name: "Liam Lawson", team: "Racing Bulls", number: 30, color: "#6b9fff", country: "New Zealand", wins: 0, podiums: 0, championships: 0, image: "liam-lawson.png" },
  { name: "Arvid Lindblad", team: "Racing Bulls", number: 41, color: "#6b9fff", country: "United Kingdom", wins: 0, podiums: 0, championships: 0, image: "arvid-lindblad.png" },
  { name: "Sergio Perez", team: "Cadillac", number: 11, color: "#d6b66a", country: "Mexico", wins: 6, podiums: 39, championships: 0, image: "sergio-perez.png" },
  { name: "Valtteri Bottas", team: "Cadillac", number: 77, color: "#d6b66a", country: "Finland", wins: 10, podiums: 67, championships: 0, image: "valtteri-bottas.png" }
];

function DriverProfile() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [driverData, setDriverData] = useState(initialDriverData);
  const [apiStatus, setApiStatus] = useState("CONNECTING");
  const [visible, setVisible] = useState(false);

  // FETCH DRIVER DATA FROM BACKEND
  useEffect(() => {
    const fetchDrivers = async () => {
      try {
        const response = await fetch("https://formula-x-ozz0.onrender.com/api/drivers");

        if (!response.ok) {
          throw new Error("Drivers API connection failed");
        }

        const data = await response.json();

        if (!data.success || !Array.isArray(data.drivers)) {
          throw new Error("Invalid Drivers API response");
        }

        const updatedDrivers = initialDriverData.map((localDriver) => {
          const apiDriver = data.drivers.find(
            (driver) => driver.number === localDriver.number
          );

          if (!apiDriver) return localDriver;

          return {
            ...localDriver,
            ...apiDriver,
            color: localDriver.color,
            country: localDriver.country,
            image: localDriver.image
          };
        });

        setDriverData(updatedDrivers);
        setApiStatus("ONLINE");

        console.log("Driver Profile API Connected:", data);

      } catch (error) {
        console.error("Driver Profile API Error:", error);
        setApiStatus("OFFLINE");
      }
    };

    fetchDrivers();
  }, []);

  // FIND DRIVER
  const driverIndex = driverData.findIndex(
    (item) => item.number === Number(id)
  );

  const driver = driverData[driverIndex];

  // PROFILE ANIMATION
  useEffect(() => {
    setVisible(false);

    const timer = setTimeout(() => {
      setVisible(true);
    }, 100);

    return () => clearTimeout(timer);
  }, [id]);

  if (!driver) {
    return (
      <div className="fx-not-found">
        <h1>DRIVER NOT FOUND</h1>
        <Link to="/drivers">BACK TO GRID</Link>
      </div>
    );
  }

  const previousDriver = driverData[driverIndex - 1];
  const nextDriver = driverData[driverIndex + 1];

  return (
    <div
      className={`fx-profile-page ${visible ? "fx-visible" : ""}`}
      style={{ "--driver-color": driver.color }}
    >

      <Link to="/drivers" className="fx-back">
        ← BACK TO GRID
      </Link>

      <div className="fx-profile-card">

        <div className="fx-profile-top">
          <span>FORMULA X // DRIVER DATABASE</span>
          <span className="fx-live">● DRIVER PROFILE</span>
        </div>

        {/* API STATUS */}
        <div className="fx-api-indicator">
          DATABASE: {apiStatus}
        </div>

        {/* HERO */}
        <div className="fx-profile-main">

          <div className="fx-profile-left">

            <p className="fx-profile-label">
              DRIVER IDENTIFICATION
            </p>

            <p className="fx-country">
              {driver.country}
            </p>

            <h1>{driver.name}</h1>

            <h3>{driver.team}</h3>

            <div className="fx-profile-number">
              {String(driver.number).padStart(2, "0")}
            </div>

            <div className="fx-driver-status">
              <span></span>
              FORMULA X DRIVER DATABASE
            </div>

          </div>

          <div className="fx-profile-right">

            <div className="fx-glow-circle">

              <img
                src={`/images/drivers/${driver.image}`}
                alt={driver.name}
                className="fx-driver-photo"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                  e.currentTarget.nextElementSibling.style.display = "block";
                }}
              />

              <span className="fx-fallback-number">
                {String(driver.number).padStart(2, "0")}
              </span>

            </div>

            <p>RACING IDENTITY</p>

          </div>

        </div>

        {/* CAREER STATISTICS */}
        <div className="fx-section-heading">
          <span>01 //</span>
          CAREER STATISTICS
        </div>

        <div className="fx-stats-grid">

          <div className="fx-stat">
            <span>GRAND PRIX WINS</span>
            <h2>{driver.wins}</h2>
            <p>CAREER VICTORIES</p>
          </div>

          <div className="fx-stat">
            <span>PODIUMS</span>
            <h2>{driver.podiums}</h2>
            <p>TOP THREE FINISHES</p>
          </div>

          <div className="fx-stat">
            <span>WORLD TITLES</span>
            <h2>{driver.championships}</h2>
            <p>CHAMPIONSHIPS</p>
          </div>

          <div className="fx-stat">
            <span>RACING NUMBER</span>
            <h2>#{driver.number}</h2>
            <p>DRIVER ID</p>
          </div>

        </div>

        {/* DRIVER INFORMATION */}
        <div className="fx-section-heading">
          <span>02 //</span>
          DRIVER INFORMATION
        </div>

        <div className="fx-info-grid">

          <div className="fx-info-box">
            <span>FULL NAME</span>
            <h3>{driver.name}</h3>
          </div>

          <div className="fx-info-box">
            <span>CONSTRUCTOR</span>
            <h3>{driver.team}</h3>
          </div>

          <div className="fx-info-box">
            <span>NATIONALITY</span>
            <h3>{driver.country}</h3>
          </div>

          <div className="fx-info-box">
            <span>DRIVER NUMBER</span>
            <h3>#{driver.number}</h3>
          </div>

        </div>

        {/* PREVIOUS / NEXT DRIVER */}
        <div className="fx-driver-navigation">

          <button
            className="fx-nav-button"
            disabled={!previousDriver}
            onClick={() =>
              navigate(`/driver/${previousDriver.number}`)
            }
          >
            <span>← PREVIOUS DRIVER</span>
            <strong>
              {previousDriver ? previousDriver.name : "NO DRIVER"}
            </strong>
          </button>

          <div className="fx-driver-position">
            <span>DRIVER POSITION</span>
            <h2>
              {String(driverIndex + 1).padStart(2, "0")}
              <small> / 20</small>
            </h2>
          </div>

          <button
            className="fx-nav-button fx-next-button"
            disabled={!nextDriver}
            onClick={() =>
              navigate(`/driver/${nextDriver.number}`)
            }
          >
            <span>NEXT DRIVER →</span>
            <strong>
              {nextDriver ? nextDriver.name : "NO DRIVER"}
            </strong>
          </button>

        </div>

        <div className="fx-profile-footer">
          <span>BEYOND THE GRID. BEYOND THE LIMIT.</span>
          <span>FORMULA X // 001</span>
        </div>

      </div>
    </div>
  );
}

export default DriverProfile;
