const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 3000;

const DATA_FILE = path.join(__dirname, "tasks.json");

// helper: read tasks
function getTasks() {
  try {
    const data = fs.readFileSync(DATA_FILE);
    return JSON.parse(data);
  } catch {
    return [];
  }
}

// helper: save tasks
function saveTasks(tasks) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(tasks, null, 2));
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  const tasks = getTasks();
  res.render("index", { tasks });
});

app.get("/tasks", (req, res) => {
  res.json(getTasks());
});

app.post("/tasks", (req, res) => {
  const tasks = getTasks();
  const { name, status, dueDate, priority } = req.body;

  if (!name || !status) {
    return res.status(400).json({ error: "Name and status are required" });
  }

  const newTask = {
    id: tasks.length ? tasks[tasks.length - 1].id + 1 : 1,
    name,
    status,
    dueDate: dueDate || "",
    priority: priority || "Medium"
  };

  tasks.push(newTask);
  saveTasks(tasks);

  res.status(201).json(newTask);
});

app.put("/tasks/:id", (req, res) => {
  const tasks = getTasks();
  const id = parseInt(req.params.id, 10);

  const task = tasks.find(t => t.id === id);
  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }

  task.status = task.status === "Pending" ? "Done" : "Pending";
  saveTasks(tasks);

  res.json(task);
});

app.delete("/tasks/:id", (req, res) => {
  let tasks = getTasks();
  const id = parseInt(req.params.id, 10);

  if (!tasks.some(task => task.id === id)) {
    return res.status(404).json({ error: "Task not found" });
  }

  tasks = tasks.filter(task => task.id !== id);
  saveTasks(tasks);

  res.json({ message: "Task deleted successfully" });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

module.exports = app;