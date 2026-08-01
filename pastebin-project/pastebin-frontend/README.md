# PasteBin Frontend

A single-page web client for the PasteBin API — create, browse, view, and delete pastes.

## Tech
Plain HTML + CSS + JavaScript (no build step, no framework, no dependencies).

## Running it

1. Make sure the backend API is running first (see `pastebin-api/README.md`):
   ```bash
   cd pastebin-api
   node server.js
   ```
   It should be live at `http://localhost:3000`.

2. Open `index.html` directly in your browser (double-click it, or right-click → Open With → Browser).

That's it — no install, no server needed for the frontend itself.

> If you want to serve it via a local server instead of opening the file directly, you can run `npx serve .` inside this folder.

## Configuration
The API URL is set at the top of the `<script>` tag in `index.html`:
```js
const API_BASE = 'http://localhost:3000';
```
Change this if you deploy the backend somewhere else (e.g. a public URL).

## Features
- Create a paste with title, language, and content
- View all pastes in a live list
- Click a paste to view full content in a modal
- Delete a paste from the modal
- Graceful error state if the API isn't reachable
