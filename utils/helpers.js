const fs = require('fs');
const path = require('path');
const DB_FILE = path.join(__dirname, '..', 'database.json');

function readDB() {
  if (!fs.existsSync(DB_FILE)) fs.writeFileSync(DB_FILE, JSON.stringify({ products: [], orders: [], users: [] }, null, 2));
  return JSON.parse(fs.readFileSync(DB_FILE));
}

function writeDB(db) {
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
}

module.exports = { readDB, writeDB };
