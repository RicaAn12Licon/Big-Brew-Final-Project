const express = require("express");
const router = express.Router();
const fs = require("fs-extra");

const DB_FILE = "database.json";

// GET all orders
router.get("/", (req, res) => {
  const db = fs.readJsonSync(DB_FILE);
  res.json(db.orders);
});

// ADD a new order
router.post("/", (req, res) => {
  const db = fs.readJsonSync(DB_FILE);
  const newOrder = req.body;

  db.orders.push(newOrder);
  fs.writeJsonSync(DB_FILE, db, { spaces: 2 });

  res.json({ message: "Order added", order: newOrder });
});

module.exports = router;
