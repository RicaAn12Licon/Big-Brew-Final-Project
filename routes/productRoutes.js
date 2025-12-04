const express = require("express");
const router = express.Router();
const fs = require("fs-extra");

const DB_FILE = "database.json";

// GET all products
router.get("/", (req, res) => {
  const db = fs.readJsonSync(DB_FILE);
  res.json(db.products);
});

// ADD a new product
router.post("/", (req, res) => {
  const db = fs.readJsonSync(DB_FILE);
  const newProduct = req.body;

  db.products.push(newProduct);
  fs.writeJsonSync(DB_FILE, db, { spaces: 2 });

  res.json({ message: "Product added", product: newProduct });
});

module.exports = router;
