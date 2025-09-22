// Load Packages
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// Create express APP
const app = express();
app.use(express.json());
app.use(cors());

// Database connect
mongoose.connect("mongodb://127.0.0.1:27017/bit")
  .then(() => console.log("BIT MongoDB connected"))
  .catch(err => console.log("Connection Error:", err));

// Schema + Model
const personSchema = new mongoose.Schema({
  name: String,
  age: Number,
  email: String,
  department: String,
  phone: String,
  address: String,
  year: Number
});

const Person = mongoose.model("Person", personSchema, "students");

// ---------------- ROUTES ----------------

// READ (all students)
app.get("/", async (_req, res) => {
  try {
    const people = await Person.find().sort({ name: 1 });
    res.json(people);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// CREATE (new student)
app.post("/", async (req, res) => {
  try {
    const person = await Person.create({
      name: req.body.name,
      age: Number(req.body.age),
      email: req.body.email,
      department: req.body.department,
      phone: req.body.phone,
      address: req.body.address,
      year: Number(req.body.year)
    });
    res.status(201).json(person);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// UPDATE (by id)
app.put("/:id", async (req, res) => {
  try {
    const updated = await Person.findByIdAndUpdate(
      req.params.id,
      {
        name: req.body.name,
        age: Number(req.body.age),
        email: req.body.email,
        department: req.body.department,
        phone: req.body.phone,
        address: req.body.address,
        year: Number(req.body.year)
      },
      { new: true }
    );

    if (!updated) return res.status(404).json({ error: "Not found" });
    res.json(updated);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// DELETE (by id)
app.delete("/:id", async (req, res) => {
  try {
    const deleted = await Person.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Not Found" });
    res.json({ ok: true });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// ---------------- START SERVER ----------------
app.listen(4000, () =>
  console.log("Server is running at http://localhost:4000")
);
