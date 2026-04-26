const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// 🔗 Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/foodDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// 📦 Schema
const OrderSchema = new mongoose.Schema({
  item: String,
  price: Number
});

const Order = mongoose.model("Order", OrderSchema);

// ✅ API to save item
app.post("/add", async (req, res) => {
  try {
    const newItem = new Order(req.body);
    await newItem.save();
    res.send("Item saved");
  } catch (err) {
    res.status(500).send(err);
  }
});

// 🚀 Start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});