const express = require("express");
const cors = require("cors");
const fs = require("fs-extra");

const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");

const app = express();
app.use(cors());
app.use(express.json());

// Health Check
app.get("/", (req, res) => res.send("Big Brew Backend OK"));

// Routes
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);

const PORT = 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
