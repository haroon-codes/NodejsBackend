const express = require("express");
const app = express();
const cors = require("cors");
const PORT = 3001;

app.use(cors());

const users = [
  { id: 1, name: "haroon " },
  { id: 2, name: "ahmad " },
  { id: 3, name: "mahmood " },
];

// Middleware: runs before every request
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url} - ${new Date().toISOString()}`);
  next(); // Must call next() to continue to route handler
});

// Middleware: parse JSON bodies (like React form handling)
app.use(express.json());

app.get("/api/users", (req, res) => {
  res.json(users);
});
//for single user
app.get("/api/users/:id", (req, res) => {
  const userId = parseInt(req.params.id);
  const user = users.find((u) => u.id === userId);
  if (!user) {
    return res.json({ error: "user not found" });
  } else {
    res.json(user);
  }
});

app.get("/", (req, res) => {
  res.send("Hello with middleware!");
});

app.listen(PORT, () => {
  console.log(`middleware is running on http://localhost:${PORT}`);
});
