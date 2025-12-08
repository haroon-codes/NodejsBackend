const express = require("express");
const app = express();
const PORT = 3002;

const users = [
  { id: 1, position: "admin", name: "ahmad" },
  { id: 2, position: "HR", name: "mahmood" },
  { id: 3, position: "developer", name: "ramin" },
];

const logger = (req, res, next) => {
  console.log(`${req.method} - ${req.url} -${new Date().toISOString()}`);
  next();
};

app.use("/api/users", logger);

app.get("/api/users", (req, res) => {
  res.json(users);
});

app.get("/api/users/:id", (req, res) => {
  const userId = parseInt(req.params.id);
  const user = users.find((u) => u.id === userId);
  if (!user) {
    res.json({ error: "no user found with the given Id" });
  } else {
    res.json(user);
  }
});

app.use((req, res) => {
  res.send("route not found");
});

app.listen(PORT, () => {
  console.log(`middleware is running on http://localhost:${PORT} `);
});
