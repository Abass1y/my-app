# Simple Weather App (React)

A minimal React app that fetches current weather via Open-Meteo. Users can search by city and see temperature (°C), description, and an icon with clean loading/error handling.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the dev server:
   ```bash
   npm run dev
   ```
   The app runs at http://localhost:5173.

## Build
```bash
npm run build
```

## Notes
- Powered by Open-Meteo; no API key required.
- Units are metric (°C). Adjust in `src/App.jsx` if needed.
- No Tailwind or external UI libraries; just React + CSS.
