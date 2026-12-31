/**
 * Hooghouden - Optionele leaderboard server
 * 
 * Installatie:
 *   npm install express better-sqlite3 cors
 * 
 * Starten:
 *   node server.js
 * 
 * De server draait op poort 3000.
 * Het spel werkt ook zonder deze server (lokaal leaderboard).
 */

const express = require('express');
const Database = require('better-sqlite3');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// SQLite database
const db = new Database(path.join(__dirname, 'hooghouden.db'));
db.exec(`
    CREATE TABLE IF NOT EXISTS scores (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        score INTEGER NOT NULL,
        date DATETIME DEFAULT CURRENT_TIMESTAMP
    )
`);

// GET /api/leaderboard - Top 10 scores
app.get('/api/leaderboard', (req, res) => {
    const scores = db.prepare(
        'SELECT name, score, date FROM scores ORDER BY score DESC LIMIT 10'
    ).all();
    res.json(scores);
});

// POST /api/leaderboard - Submit a score
app.post('/api/leaderboard', (req, res) => {
    const { name, score } = req.body;
    
    if (!name || typeof name !== 'string' || name.length > 15) {
        return res.status(400).json({ error: 'Ongeldige naam (max 15 tekens)' });
    }
    if (typeof score !== 'number' || score < 0 || score > 10000) {
        return res.status(400).json({ error: 'Ongeldige score' });
    }
    
    const cleanName = name.replace(/[<>&"']/g, '').trim();
    if (!cleanName) {
        return res.status(400).json({ error: 'Naam mag niet leeg zijn' });
    }
    
    db.prepare('INSERT INTO scores (name, score) VALUES (?, ?)').run(cleanName, Math.floor(score));
    res.json({ success: true });
});

app.listen(PORT, () => {
    console.log(`🏆 Hooghouden server draait op http://localhost:${PORT}`);
    console.log(`📱 Open het spel op http://localhost:${PORT}`);
});
