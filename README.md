# Global Trend Assignment

Simple full-stack Task Manager built with React (Vite) on the frontend and Express on the backend.

## Tech Stack

- Frontend: React + Vite + Axios + Tailwind CSS
- Backend: Node.js + Express
- Data store: In-memory array (server-side)

## Project Structure

- `client/` React app
- `server/` Express API

## Task Data Model

- `id`: unique identifier (UUID string)
- `title`: task title (required, max 120 characters)
- `completed`: boolean status
- `createdAt`: ISO date string timestamp

## Setup

Install dependencies in both apps.

```bash
cd client
npm install
```

```bash
cd ../server
npm install
```

## Run the App

You need two terminals.

1. Start backend API

```bash
cd server
node index.js
```

Backend runs on `http://localhost:3000`.

2. Start frontend

```bash
cd client
npm run dev
```

## How to Verify Quickly

- Add a task
- Toggle completed state
- Edit a task title
- Delete a task
- Refresh browser page and confirm tasks are still visible while server is running

## Assumptions and Trade-offs

I kept this assignment intentionally simple and focused on core CRUD behavior.

- Tasks are stored in server memory, not a database.
  - Good: fast to build, easy to review in an assignment.
  - Trade-off: data is lost when the backend restarts.
- API base URL is hardcoded to `http://localhost:3000` in `client/src/api.js`.
  - Good: zero environment setup for local demo.
  - Trade-off: for deployment, this should move to environment variables.
- No authentication/authorization is added.
  - Good: keeps scope on task flow and API integration.
  - Trade-off: not production-ready for multi-user scenarios.
- Error handling is present in UI for failed API actions, but there is no global toast/notification system.
  - Good: enough feedback for assignment review.
  - Trade-off: UX can be improved further.

## Notes

If you get a 404 for an existing route after code changes, restart the backend so the latest route file is loaded.
