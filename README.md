# Football Scout Analytics — Frontend

A professional football player scouting dashboard built with React and TypeScript. Visualizes real player performance data and scouting scores to help football clubs identify transfer targets.

## 🔴 Live App
> [https://football-scout-frontend-sigma.vercel.app/](https://football-scout-frontend-sigma.vercel.app/)

## 📊 Overview

This frontend consumes the Football Scout Analytics API to display interactive dashboards with player statistics, radar charts, and AI-powered transfer recommendations across the Premier League, Bundesliga, and La Liga.

## ⚡ Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS v4 |
| Charts | Recharts |
| Routing | React Router v6 |
| HTTP Client | Axios |
| Icons | Lucide React |

## 🖥️ Features

- **Scout Dashboard** — Season overview, top players by position, live rankings
- **Players Explorer** — Search and filter 2,500+ players by position, nationality, and score
- **Player Profile** — Full stats, animated score ring, radar chart, position ranking
- **Transfer Recommendations** — Filter targets by position, age, score and nationality

## 🚀 Local Development

### Prerequisites
- Node.js 18+
- Football Scout Backend running locally

### Setup

```bash
git clone https://github.com/YOUR_USERNAME/football-scout-frontend
cd football-scout-frontend
npm install
npm run dev
```

App runs at `http://localhost:5173`

### Connect to backend

The app points to `http://localhost:8000` by default. To use the production API, update `src/api/client.ts`:

```ts
const api = axios.create({
  baseURL: 'https://football-scout-backend-u4sr.onrender.com',
})
```

## 📁 Project Structure

```
src/
├── api/
│   └── client.ts         ← Axios API client
├── components/
│   ├── Navbar.tsx        ← Sidebar navigation
│   └── index.tsx         ← Shared components (cards, charts, badges)
└── pages/
    ├── Dashboard.tsx     ← Main overview
    ├── Players.tsx       ← Player list with filters
    ├── PlayerDetail.tsx  ← Individual player profile
    └── Recommendations.tsx ← Transfer target finder
```

## 🔌 Backend

This frontend requires the [Football Scout Backend](https://github.com/YOUR_USERNAME/football-scout-backend) API.

## 👤 Author

**Jose Monterola** — Full Stack Developer
[jmonterolad.online](https://jmonterolad.online) · [LinkedIn](https://linkedin.com/in/YOUR_LINKEDIN) · [GitHub](https://github.com/YOUR_GITHUB)