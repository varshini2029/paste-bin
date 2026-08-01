# PasteBin

A full-stack app for creating, retrieving, listing, and deleting text/code pastes.

## Structure
```
pastebin-project/
├── pastebin-api/         # Backend: Node.js + Express + SQLite (Dockerized)
└── pastebin-frontend/    # Frontend: plain HTML/CSS/JS client
```

## Quick Start

**1. Start the backend**
```bash
cd pastebin-api
npm install
node server.js
```
Runs at `http://localhost:3000`. (Or use `docker compose up --build` — see `pastebin-api/README.md`.)

**2. Open the frontend**
```bash
cd pastebin-frontend
```
Just open `index.html` in your browser.

## Architecture
```
Browser (pastebin-frontend/index.html)
        |
        |  fetch() calls
        v
Express API (pastebin-api/server.js) — http://localhost:3000
        |
        v
SQLite database (pastebin-api/data/pastebin.db)
```

See each subfolder's README for full setup instructions and API documentation.
