# Week 2 Node.js and Express API

## Run locally
1. Install Node.js.
2. Run `npm install`.
3. Run `npm start`.
4. Open `http://localhost:3000` in a browser.

## Endpoints
- `GET /` — sends `My Week 2 API!` to API clients; serves the static HTML page to browsers.
- `POST /user` — accepts JSON `{ "name": "Daniel", "email": "daniel@example.com" }`; responds `Hello, Daniel!`.
- `GET /user/:id` — responds `User [id] profile`.

Missing name or email returns HTTP 400. Invalid JSON also returns HTTP 400.

## Deployment
Set the environment variable `PORT` only if your host requires it; the app uses `process.env.PORT` and falls back to 3000.
