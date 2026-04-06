const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// In-memory tasks
let tasks = [
  { id: 1, name: "Learn Docker", status: "Pending" },
  { id: 2, name: "Build GitHub Actions", status: "Done" }
];

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Home page
app.get("/", (req, res) => {
  res.render("index", { tasks });
});

// Get all tasks
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

// Add task
app.post("/tasks", (req, res) => {
  const { name, status } = req.body;

  if (!name || !status) {
    return res.status(400).json({ error: "Name and status are required" });
  }

  const newTask = {
    id: tasks.length + 1,
    name,
    status
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

// Delete task
app.delete("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);
  tasks = tasks.filter(task => task.id !== id);
  res.json({ message: "Task deleted successfully" });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

module.exports = app;