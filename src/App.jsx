import React, { useState, useEffect } from "react";

import Drivers from "./pages/Drivers";
import Teams from "./pages/Teams";
import Analytics from "./pages/Analytics";
import Predictions from "./pages/Predictions";
import DriverProfile from "./pages/DriverProfile";
import TeamProfile from "./pages/TeamProfile";
import RaceCalendar from "./pages/RaceCalendar";
import Sessions from "./pages/Sessions";
import Standings from "./pages/Standings";
import Results from "./pages/Results";
import LiveDashboard from "./pages/LiveDashboard";

import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation
} from "react-router-dom";

import "./App.css";

/* =====================================
   SCROLL TO TOP
===================================== */

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }, [pathname]);

  return null;
}

/* =====================================
   NAVBAR
===================================== */

function Navbar() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const navLinks = [
    { name: "HOME", path: "/" },
    { name: "DRIVERS", path: "/drivers" },
    { name: "TEAMS", path: "/teams" },
    { name: "RACE CALENDAR", path: "/race-calendar" },
    { name: "SESSIONS", path: "/sessions" },
    { name: "STANDINGS", path: "/standings" },
    { name: "RACE RESULTS", path: "/results" },
    { name: "LIVE DATA", path: "/live-dashboard" },
    { name: "ANALYTICS", path: "/analytics" },
    { name: "PREDICTIONS", path: "/predictions" }
  ];

  const isActive = (path) => {
    if (path === "/") {
      return location.pathname === "/";
    }

    return (
      location.pathname === path ||
      location.pathname.startsWith(path + "/")
    );
  };

  return (
    <>
      <nav className="fx-navbar">

        <Link to="/" className="fx-logo">
          FORMULA <span>X</span>
        </Link>

        <div className="fx-desktop-links">

          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={isActive(link.path) ? "fx-active" : ""}
            >
              {link.name}
            </Link>
          ))}

        </div>

        <Link to="/drivers" className="fx-desktop-cta">
          GET STARTED <span>↗</span>
        </Link>

        <button
          className={`fx-menu-button ${
            menuOpen ? "fx-menu-open" : ""
          }`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

      </nav>

      {/* MOBILE MENU */}

      <div
        className={`fx-mobile-menu ${
          menuOpen ? "fx-mobile-visible" : ""
        }`}
      >

        <div className="fx-mobile-menu-content">

          <div className="fx-mobile-heading">
            <span>FORMULA X</span>
            <span>01 / NAVIGATION</span>
          </div>

          <div className="fx-mobile-links">

            {navLinks.map((link, index) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className={
                  isActive(link.path) ? "fx-mobile-active" : ""
                }
              >

                <span className="fx-link-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span>{link.name}</span>

                <span className="fx-link-arrow">↗</span>

              </Link>
            ))}

          </div>

          <Link
            to="/drivers"
            className="fx-mobile-cta"
            onClick={() => setMenuOpen(false)}
          >
            ENTER THE GRID ↗
          </Link>

          <div className="fx-mobile-footer">
            <span>ENGINEERED FOR SPEED</span>
            <span>BUILT FOR THE GRID.</span>
          </div>

        </div>

      </div>
    </>
  );
}

/* =====================================
   HOME PAGE
===================================== */

function Home() {
  return (
    <div className="website">

      <main className="hero">

        <div className="hero-text">

          <p className="tag">
            THE NEXT GENERATION OF FORMULA 1
          </p>

          <h1>
            BEYOND
            <br />
            THE <span>GRID.</span>
          </h1>

          <p className="description">
            Experience Formula One through advanced
            statistics, driver performance analytics
            and artificial intelligence.
          </p>

          <div className="hero-buttons">

            <Link to="/drivers">
              <button className="start-btn">
                ENTER THE GRID →
              </button>
            </Link>

            <Link to="/analytics">
              <button className="secondary-btn">
                EXPLORE DATA ↗
              </button>
            </Link>

          </div>

        </div>

        <div className="hero-image">

          <div className="car-glow"></div>
          <div className="hologram-ring"></div>

          <img
            src="/images/cars/hologram-f1.png"
            alt="Holographic Formula X Racing Car"
            className="hologram-car"
          />

          <div className="car-caption">
            <span>FX // CONCEPT 01</span>
            <h3>FUTURE OF RACING</h3>
          </div>

        </div>

        <div className="racing-hud">

          <div className="hud-item">
            <span>SPEED</span>
            <h2>328 <small>KM/H</small></h2>
          </div>

          <div className="hud-item">
            <span>GEAR</span>
            <h2>08</h2>
          </div>

          <div className="hud-item">
            <span>DRS</span>
            <h2>ACTIVE</h2>
          </div>

        </div>

        <div className="race-info">

          <div className="race-status">
            <span className="live-dot"></span>
            <span>RACE STATUS</span>
            <h3>LIVE SESSION</h3>
          </div>

          <div className="next-race">
            <span>NEXT GRAND PRIX</span>
            <h3>MONACO GP</h3>
            <p>MONTE CARLO • MONACO</p>
          </div>

        </div>

      </main>

      <footer className="home-stats">

        <div>
          <h2>24</h2>
          <span>GRAND PRIX</span>
        </div>

        <div>
          <h2>20</h2>
          <span>DRIVERS</span>
        </div>

        <div>
          <h2>11</h2>
          <span>TEAMS</span>
        </div>

        <div>
          <h2>AI</h2>
          <span>PREDICTIONS</span>
        </div>

      </footer>

    </div>
  );
}

/* =====================================
   BACKEND STATUS
===================================== */

function BackendStatus() {
  const [status, setStatus] = useState("CONNECTING");

  useEffect(() => {
    fetch("https://formula-x-ozz0.onrender.com/api/status")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Backend connection failed");
        }

        return response.json();
      })
      .then((data) => {
        console.log("FORMULA X Backend:", data);
        setStatus("ONLINE");
      })
      .catch((error) => {
        console.error("Backend Error:", error);
        setStatus("OFFLINE");
      });
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        bottom: "15px",
        right: "15px",
        zIndex: 9999,
        background: "#101820",
        color: status === "ONLINE" ? "#00ffae" : "#ff6464",
        border: "1px solid currentColor",
        padding: "10px 16px",
        borderRadius: "8px",
        fontSize: "12px",
        letterSpacing: "1px"
      }}
    >
      ● BACKEND {status}
    </div>
  );
}

/* =====================================
   MAIN APP LAYOUT
===================================== */

function AppLayout() {
  const location = useLocation();

  return (
    <>

      <ScrollToTop />

      <Navbar />

      <BackendStatus />

      <div
        className="page-transition"
        key={location.pathname}
      >

        <Routes>

          {/* HOME */}

          <Route
            path="/"
            element={<Home />}
          />

          {/* DRIVERS */}

          <Route
            path="/drivers"
            element={<Drivers />}
          />

          <Route
            path="/driver/:id"
            element={<DriverProfile />}
          />

          {/* TEAMS */}

          <Route
            path="/teams"
            element={<Teams />}
          />

          <Route
            path="/team/:id"
            element={<TeamProfile />}
          />

          {/* RACE CALENDAR */}

          <Route
            path="/race-calendar"
            element={<RaceCalendar />}
          />

          {/* SESSIONS */}

          <Route
            path="/sessions"
            element={<Sessions />}
          />

          {/* STANDINGS */}

          <Route
            path="/standings"
            element={<Standings />}
          />

          {/* RACE RESULTS */}

          <Route
            path="/results"
            element={<Results />}
          />

          {/* LIVE DASHBOARD */}

          <Route
            path="/live-dashboard"
            element={<LiveDashboard />}
          />

          {/* ANALYTICS */}

          <Route
            path="/analytics"
            element={<Analytics />}
          />

          {/* PREDICTIONS */}

          <Route
            path="/predictions"
            element={<Predictions />}
          />

          {/* 404 PAGE */}

          <Route
            path="*"
            element={
              <div className="not-found-page">

                <h1>404</h1>

                <h2>PAGE NOT FOUND</h2>

                <Link to="/">
                  RETURN HOME ↗
                </Link>

              </div>
            }
          />

        </Routes>

      </div>

    </>
  );
}

/* =====================================
   APP ENTRY
===================================== */

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;