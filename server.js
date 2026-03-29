const express = require("express");
const app = express();

app.use(express.json());
app.use(express.static("public"));

// ===== DATA =====
let tasks = [];
let sessions = [];

let currentStatus = "offline";
let currentStartTime = null;

let taskId = 1;

// ===== LIVE STATUS + TIMER =====
app.get("/live-time", (req, res) => {
  res.json({
    status: currentStatus,
    startTime: currentStartTime
  });
});

// ===== START WORK =====
app.post("/start-work", (req, res) => {
  currentStatus = "online";
  currentStartTime = new Date();
  res.send("started");
});

// ===== STOP WORK =====
app.post("/stop-work", (req, res) => {
  currentStatus = "offline";

  if (currentStartTime) {
    sessions.push({
      start_time: currentStartTime,
      end_time: new Date()
    });
  }

  currentStartTime = null;
  res.send("stopped");
});

// ===== TASKS =====
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

app.post("/add-task", (req, res) => {
  const task = req.body.task;

  tasks.push({
    id: taskId++,
    task,
    completed: false
  });

  res.send("added");
});

app.post("/delete-task/:id", (req, res) => {
  const id = parseInt(req.params.id);
  tasks = tasks.filter(t => t.id !== id);
  res.send("deleted");
});

app.post("/toggle-task/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const task = tasks.find(t => t.id === id);
  if (task) task.completed = !task.completed;
  res.send("toggled");
});

// ===== HISTORY =====
app.get("/sessions", (req, res) => {
  res.json(sessions);
});

app.post("/clear-history", (req, res) => {
  sessions = [];
  res.send("cleared");
});

// ===== START SERVER =====
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("🔥 Server running on port " + PORT);
});;