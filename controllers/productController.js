const { loadDB } = require("../config/db");

exports.getProducts = (req, res) => {
  const db = loadDB();
  res.json(db.products);
};
