const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

// ---- "DATABASE" SETUP ----
// Pure JavaScript persistent storage: a JSON file on disk.
// No native compilation needed (unlike better-sqlite3), so it works
// on any machine with just Node.js installed — no build tools required.
const dataDir = path.join(__dirname, 'data');
const dbFile = path.join(dataDir, 'pastebin.json');

if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir);
if (!fs.existsSync(dbFile)) fs.writeFileSync(dbFile, '[]');

function readPastes() {
  const raw = fs.readFileSync(dbFile, 'utf-8');
  return JSON.parse(raw);
}

function writePastes(pastes) {
  fs.writeFileSync(dbFile, JSON.stringify(pastes, null, 2));
}

// ---- HEALTH CHECK ----
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// ---- CREATE a paste ----
app.post('/api/pastes', (req, res) => {
  const { title, content, language } = req.body;

  if (!content || content.trim() === '') {
    return res.status(400).json({ error: 'content is required' });
  }

  const paste = {
    id: uuidv4(),
    title: title || 'Untitled',
    content,
    language: language || 'plaintext',
    created_at: new Date().toISOString()
  };

  const pastes = readPastes();
  pastes.unshift(paste); // newest first
  writePastes(pastes);

  res.status(201).json(paste);
});

// ---- LIST all pastes ----
app.get('/api/pastes', (req, res) => {
  const pastes = readPastes();
  // return metadata only, not full content, for a lightweight list
  const list = pastes.map(({ id, title, language, created_at }) => ({
    id, title, language, created_at
  }));
  res.json(list);
});

// ---- GET one paste ----
app.get('/api/pastes/:id', (req, res) => {
  const pastes = readPastes();
  const paste = pastes.find(p => p.id === req.params.id);
  if (!paste) {
    return res.status(404).json({ error: 'paste not found' });
  }
  res.json(paste);
});

// ---- DELETE a paste ----
app.delete('/api/pastes/:id', (req, res) => {
  const pastes = readPastes();
  const index = pastes.findIndex(p => p.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'paste not found' });
  }
  pastes.splice(index, 1);
  writePastes(pastes);
  res.status(204).send();
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Pastebin API running on http://localhost:${PORT}`);
});
