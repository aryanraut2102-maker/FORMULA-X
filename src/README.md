# FORMULA X
### Formula 1 Performance Analytics and Prediction System

## 1. Project Overview
FORMULA X is a web-based Formula 1 information and analytics platform. It provides information about Formula 1 drivers, teams, race calendars, sessions, championship standings and race results.

The platform combines a futuristic user interface with backend API integration to present Formula 1 data in an organized and interactive way.

## 2. Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3
- React Router
- Vite

**Backend**
- Node.js
- Express.js
- REST APIs

**Data Sources**
- OpenF1 API
- Jolpica F1 API

## 3. Main Features

- Home Dashboard
- Driver Information and Profiles
- Constructor and Team Profiles
- Race Calendar
- Formula 1 Sessions
- Driver Championship Standings
- Constructor Championship Standings
- Race Results
- Live Dashboard with session information
- Analytics
- Player/Driver Predictions
- Responsive User Interface

## 4. Project Structure

```text
FORMULA-X/
│
├── backend/
│   ├── routes/
│   │   ├── drivers.js
│   │   ├── teams.js
│   │   ├── f1.js
│   │   ├── standings.js
│   │   └── results.js
│   ├── server.js
│   └── .env
│
├── public/
│   └── images/
│
├── src/
│   ├── pages/
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── package.json
└── README.md
```

## 5. How to Run the Project

### Start Frontend

Open the project terminal:

```bash
npm install
npm run dev
```

### Start Backend

Open another terminal:

```bash
cd backend
npm install
node server.js
```

Frontend: http://localhost:5173

Backend: https://formula-x-ozz0.onrender.com

## 6. API Endpoints

- `/api/status`
- `/api/drivers`
- `/api/teams`
- `/api/f1/meetings?year=2026`
- `/api/f1/sessions?year=2026`
- `/api/standings/drivers?year=2025`
- `/api/standings/constructors?year=2025`
- `/api/results/races?year=2025`

## 7. Project Objective

The main objective of FORMULA X is to develop an interactive platform that organizes Formula 1 information and demonstrates how modern web technologies and external APIs can be used to access, process and display motorsport data.

## 8. Future Scope

- Real-time race telemetry integration
- Advanced driver performance comparison
- Machine learning-based race predictions
- Historical performance analysis
- Interactive charts and visualizations
- User authentication and personalized dashboards

## 9. Conclusion

FORMULA X demonstrates the integration of frontend development, backend services and external data APIs to build an interactive Formula 1 analytics platform.   