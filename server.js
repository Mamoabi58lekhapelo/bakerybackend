// server.js
const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json()); // To parse JSON from React

// ✅ MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "Lilly",       
  password: "lekha58pelo",       
  database: "bakerydo" 
});

db.connect((err) => {
  if (err) {
    console.error("❌ Database connection failed:", err);
  } else {
    console.log("✅ Connected to MySQL database (bakerydo)");
  }
});

// 🏠 Test route
app.get("/", (req, res) => {
  res.send("✅ Sweet Crust Bakery Backend is running!");
});

// 📥 Get all orders
app.get("/api/orders", (req, res) => {
  db.query("SELECT * FROM orders", (err, result) => {
    if (err) {
      console.error("❌ Error fetching orders:", err);
      return res.status(500).json({ error: err.message });
    }
    res.json(result);
  });
});

// ➕ Add new order
app.post("/api/orders", (req, res) => {
  const { customer, product, quantity, date, status } = req.body;
  const sql = `
    INSERT INTO orders (customer, product, quantity, date, status)
    VALUES (?, ?, ?, ?, ?)
  `;
  db.query(sql, [customer, product, quantity, date, status], (err, result) => {
    if (err) {
      console.error("❌ Error inserting data:", err);
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: "✅ Order added successfully" });
  });
});

// 🔄 Update order status
app.put("/api/orders/:id", (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const sql = "UPDATE orders SET status=? WHERE id=?";
  db.query(sql, [status, id], (err, result) => {
    if (err) {
      console.error("❌ Error updating order:", err);
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: "✅ Order status updated" });
  });
});

// ❌ Delete order
app.delete("/api/orders/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM orders WHERE id=?";
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error("❌ Error deleting order:", err);
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: "✅ Order deleted" });
  });
});

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
