/**
 * Sofia Fedorova
 * CS 233W Term Project
 * 12/01/2025
 */

const express = require("express");
const mongoose = require("mongoose");
const logger = require("./middleware/logger"); 
const todoRoutes = require("./routes/todo"); 
require("dotenv").config();

const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use(logger);

// View engine
app.set("view engine", "ejs");

// Routes
app.use("/todo", todoRoutes);

app.get("/", (req, res) => {
  res.render("index", { 
    title: "Welcome", 
    article: "Your To‑Do List Creator",  
    showHeader: true 
  });
});

// Error handler 
app.use((err, req, res, next) => {
  console.error("Error:", err.message);
  res.status(500).send("Something went wrong!");
});

const PORT = process.env.PORT || 3000;



mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => {
      console.log(` Server running`);
    });
  })
  .catch(err => {
    console.error(" MongoDB connection error:", err.message);
  });
