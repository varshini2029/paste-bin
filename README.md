 # PasteBin

A full-stack application that lets users create, retrieve, list, and delete text or code snippets ("pastes") through a REST API and a web client.

## Tech Stack
- **Backend:** Node.js + Express
- **Database:** JSON file-based storage (pure JavaScript, no native compilation required)
- **Frontend:** Plain HTML, CSS, and JavaScript (no framework)
- **Containerization:** Docker + Docker Compose

 ## Architecture

Browser (pastebin-frontend/index.html)
|
| fetch() calls
v
Express API (pastebin-api/server.js) — http://localhost:3000
|
v
JSON file storage (pastebin-api/data/pastebin.json)
## Quick Start

### 1. Start the backend
```bash
cd pastebin-api
npm install
node server.js
```
API runs at `http://localhost:3000`.

**Or run it with Docker instead:**
```bash
cd pastebin-api
docker compose up --build
```

### 2. Open the frontend
Open `pastebin-frontend/index.html` directly in your browser. It's already configured to talk to `http://localhost:3000`.

## API Documentation

Base URL: `http://localhost:3000`

### Health Check
Body:
```json
{
  "title": "My Snippet",
  "content": "console.log('hello world')",
  "language": "javascript"
}
```
`content` is required. `title` and `language` are optional.

Response `201`:
```json
{
  "id": "uuid-here",
  "title": "My Snippet",
  "content": "console.log('hello world')",
  "language": "javascript",
  "created_at": "2026-08-01T12:42:23.000Z"
}
```

### List All Pastes
Returns an array of paste metadata (id, title, language, created_at).

### Get a Single Paste
Returns the full paste object, or `404` if not found.

### Delete a Paste
Returns `204 No Content` on success, or `404` if not found.

## Example curl commands
```bash
# Create
curl -X POST http://localhost:3000/api/pastes \
  -H "Content-Type: application/json" \
  -d '{"title":"Hello","content":"print(1)","language":"python"}'

# List
curl http://localhost:3000/api/pastes

# Get one
curl http://localhost:3000/api/pastes/<id>

# Delete
curl -X DELETE http://localhost:3000/api/pastes/<id>
```

## Features
- Create, view, list, and delete pastes
- Persistent storage (survives server restarts)
- Syntax language tagging
- Simple, distinct terminal-styled UI
- Dockerized backend with health check endpoint
