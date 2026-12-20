# Fog Mode — Winter Frontend

React + TypeScript + Vite frontend. The existing framework and language are preserved.

## Local setup

1. Install Node.js (LTS).
2. Copy `.env.example` to `.env`.
3. Set `VITE_API_BASE_URL` to your Spring Boot base URL. For local development:

   ```env
   VITE_API_BASE_URL=http://localhost:8080
   ```

4. Install and run:

   ```bash
   npm install
   npm run dev
   ```

## Backend endpoints used by the journey flow

- `GET /api/stations`
- `GET /api/trains?from={stationCode}&to={stationCode}`
- `GET /api/transfers?station={stationCode}&fromPlatform={platform}&toPlatform={platform}`
- `POST /api/trips`
- `POST /api/trips/{id}/start`
- `GET /api/trips/{id}`
- `POST /api/trips/{id}/delay?minutes={minutes}`

Timetable `HH:mm` values are interpreted as India Standard Time (UTC+05:30) for the selected travel date before being sent to the backend as ISO-8601 timestamps.

## Important backend limitations

The backend currently exposes notification sending but no notification-history GET endpoint. It also does not expose check-in, connection-switch, or arrival-confirmation endpoints. Those UI actions are not represented as working backend features in this integration.

The supplied station JSON contains station codes, names and cities, but no latitude/longitude or route geometry. A geographically accurate interactive map needs station coordinates and a rail-route geometry source; this project must not invent live train positions.
