const { loadDB, saveDB } = require("../config/db");

exports.createOrder = (req, res) => {
  const db = loadDB();
  const newOrder = { id: Date.now(), ...req.body };
  db.orders.push(newOrder);
  saveDB(db);
  res.json({ message: "Order created", order: newOrder });
};

exports.getOrders = (req, res) => {
  const db = loadDB();
  res.json(db.orders);
};
