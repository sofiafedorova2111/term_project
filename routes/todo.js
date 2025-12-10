const express = require("express");
const router = express.Router();
const todoList = require("../models/todo");


router.get("/", async (req, res) => {
  try {
    const todos = await todoList.find().sort({ dueDate: 1 });
    res.render("list", { title: "My Tasks", todos });
  } catch (err) {
    console.error("Error retrieving tasks:", err.message);
    res.status(500).send("Error retrieving tasks");
  }
});


router.get("/add", (req, res) => {
  res.render("add", { title: "Add Task" });
});

router.post("/add", async (req, res) => {
  try {
    req.body.completed = req.body.completed === "on";
    await todoList.create(req.body);
    res.redirect("/todo");
  } catch (err) {
    console.error("Error adding task:", err.message);
    res.status(500).send("Error adding task");
  }
});


router.get("/edit", async (req, res) => {
  try {
    const todos = await todoList.find();
    res.render("edit", { title: "Edit a Task", todos });
  } catch (err) {
    console.error("Error loading edit page:", err.message);
    res.status(500).send("Error loading edit page");
  }
});

router.post("/edit", async (req, res) => {
  try {
    req.body.completed = req.body.completed === "on";
    await todoList.findByIdAndUpdate(req.body.todoId, req.body);
    res.redirect("/todo");
  } catch (err) {
    console.error("Error updating task:", err.message);
    res.status(500).send("Error updating task");
  }
});


router.get("/delete", async (req, res) => {
  try {
    const todos = await todoList.find();
    res.render("delete", { title: "Delete a Task", todos });
  } catch (err) {
    console.error("Error loading delete page:", err.message);
    res.status(500).send("Error loading delete page");
  }
});

router.post("/delete", async (req, res) => {
  try {
    await todoList.findByIdAndDelete(req.body.todoId);
    res.redirect("/todo");
  } catch (err) {
    console.error("Error deleting task:", err.message);
    res.status(500).send("Error deleting task");
  }
});


router.get("/filter", async (req, res) => {
  const min = Number(req.query.min || 1);
  const max = Number(req.query.max || 5);
  const todos = await todoList.find({ priority: { $gte: min, $lte: max } });
  res.render("list", { title: "Filtered Tasks", todos });
});

router.get("/search", async (req, res) => {
  const q = req.query.q || "";
  const todos = await todoList.find({ title: q });
  res.render("list", { title: "Search Results", todos });
});

router.get("/search/description", async (req, res) => {
  const pattern = req.query.pattern || "";
  const todos = await todoList.find({ description: new RegExp(pattern, "i") });
  res.render("list", { title: "Description Search", todos });
});


router.post("/toggle", async (req, res) => {
  try {
    const completed = req.body.completed === "on";
    await todoList.findByIdAndUpdate(req.body.todoId, { completed });
    res.redirect("/todo");
  } catch (err) {
    console.error("Error toggling completed:", err.message);
    res.status(500).send("Error toggling completed");
  }
});

module.exports = router;
