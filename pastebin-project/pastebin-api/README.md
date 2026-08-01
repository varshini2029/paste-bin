# PasteBin API

A simple backend for creating, retrieving, listing, and deleting text/code pastes.

## Tech Stack
- **Backend:** Node.js + Express
- **Database:** JSON file-based storage (`./data/pastebin.json`) — pure JavaScript, no native compilation required
- **Containerization:** Docker + Docker Compose

## Architecture
```
Client (web/CLI/etc.)
        |
        v
  Express API (server.js)
        |
        v
  SQLite database (data/pastebin.db)
```

## Running Locally (without Docker)

Requirements: Node.js 18+

```bash
npm install
node server.js
```

The API will start on `http://localhost:3000`.

## Running with Docker (recommended)

Requirements: Docker + Docker Compose

```bash
docker compose up --build
```

The API will be available at `http://localhost:3000`. Data is persisted in a Docker volume, so pastes survive container restarts.

To stop:
```bash
docker compose down
```

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `PORT` | `3000` | Port the API listens on |

## API Documentation

Base URL: `http://localhost:3000`

### Health Check
```
GET /health
```
**Response 200**
```json
{ "status": "ok" }
```

### Create a Paste
```
POST /api/pastes
Content-Type: application/json
```
**Body**
```json
{
  "title": "My Snippet",
  "content": "console.log('hello world')",
  "language": "javascript"
}
```
`content` is required. `title` and `language` are optional.

**Response 201**
```json
{
  "id": "08d3d7be-b19d-4e83-a378-8acb9a411f46",
  "title": "My Snippet",
  "content": "console.log('hello world')",
  "language": "javascript",
  "created_at": "2026-08-01 12:42:23"
}
```

### List All Pastes
```
GET /api/pastes
```
Returns metadata only (not full content, for a lightweight listing).

**Response 200**
```json
[
  {
    "id": "08d3d7be-b19d-4e83-a378-8acb9a411f46",
    "title": "My Snippet",
    "language": "javascript",
    "created_at": "2026-08-01 12:42:23"
  }
]
```

### Get a Single Paste
```
GET /api/pastes/:id
```
**Response 200** — full paste object (same shape as create response)
**Response 404** if not found:
```json
{ "error": "paste not found" }
```

### Delete a Paste
```
DELETE /api/pastes/:id
```
**Response 204** — No Content (success)
**Response 404** if not found:
```json
{ "error": "paste not found" }
```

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

## Project Structure
```
pastebin-api/
├── server.js           # Express app + all API routes + DB setup
├── package.json
├── Dockerfile
├── docker-compose.yml
├── .dockerignore
├── .gitignore
└── data/                # pastebin.json lives here (gitignored)
```
