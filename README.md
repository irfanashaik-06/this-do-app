# To-Do List App

A simple, beginner-friendly full-stack To-Do List application built with the MERN stack (MongoDB, Express, React with Vite, and Node.js). There is no login required — just add, complete, and delete tasks saved in MongoDB Atlas.

## Features

- View all tasks (newest first)
- Add a new task (empty or whitespace-only tasks are rejected)
- Mark tasks as done or not done with a checkbox (completed tasks show a line through the text)
- Delete tasks
- Shows a friendly message when the list is empty (`Nothing to do. Add your first task!`)
- Shows a friendly error message if the backend server is not running

## Tech Stack

- **Frontend:** React (Vite, JavaScript), CSS
- **Backend:** Node.js, Express
- **Database:** MongoDB Atlas (Mongoose)
- **Hosting (Deployment):** Vercel (frontend), Render (backend), MongoDB Atlas (database)

## Folder Structure

```text
todo-app/
├── .gitignore
├── README.md
├── server/
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── tasks.js
│   ├── .env.example
│   ├── index.js
│   └── package.json
└── client/
    ├── src/
    │   ├── App.css
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    ├── .env.example
    ├── index.html
    └── package.json
```

## Prerequisites

Before running this project locally, install or set up:

1. **Node.js** (v20 LTS or higher) and **npm**
2. **Git**
3. A free **MongoDB Atlas** cluster (with a database user and `0.0.0.0/0` allowed in Network Access)

## Local Setup & How to Run

### 1. Clone the repository

```powershell
git clone https://github.com/irfanashaik-06/this-do-app.git
cd this-do-app
```

### 2. Set up and start the backend (`server`)

```powershell
cd server
npm install
```

Create a file named `server/.env` (use `server/.env.example` as a guide) with these variables:

- `MONGO_URI` — Your MongoDB Atlas connection string (including the `/todoapp` database name)
- `PORT` — Port for the backend server (default: `5000`)
- `CLIENT_URL` — Allowed frontend origin (for local dev: `http://localhost:5173`)

Start the backend in development mode:

```powershell
npm run dev
```

You should see `Connected to MongoDB` and `Server is running on port 5000`.

### 3. Set up and start the frontend (`client`)

Open a **second** terminal from the project root:

```powershell
cd client
npm install
```

Create a file named `client/.env` (use `client/.env.example` as a guide) with:

- `VITE_API_URL` — Base URL of your backend (for local dev: `http://localhost:5000`)

Start the frontend:

```powershell
npm run dev
```

Open `http://localhost:5173` in your browser.

## API Routes

- `GET /api/health` — Returns `{ "ok": true }` to confirm the server is running.
- `GET /api/tasks` — Returns all tasks, sorted newest first.
- `POST /api/tasks` — Creates a new task from `{ "title": "..." }` (rejects empty titles).
- `PATCH /api/tasks/:id` — Toggles or updates a task's `completed` status.
- `DELETE /api/tasks/:id` — Deletes a task by its ID.

## Deployment

- **Database:** MongoDB Atlas (free M0 cluster)
- **Backend:** Render (Root Directory: `server`, Build: `npm install`, Start: `npm start`, env vars: `MONGO_URI`, `CLIENT_URL`)
- **Frontend:** Vercel (Root Directory: `client`, Framework: Vite, env var: `VITE_API_URL`)

### Live Demo (replace with your deployed URLs)

- **Frontend:** `https://YOUR-APP.vercel.app`
- **Backend Health Check:** `https://YOUR-API.onrender.com/api/health`

*(Note: A free Render backend sleeps after ~15 minutes of inactivity, so the first request may take up to a minute to wake up.)*
