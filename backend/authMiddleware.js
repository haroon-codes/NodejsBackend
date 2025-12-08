const express = require("express");
const app = express();
const PORT = 3000;

const users = [
  { id: 1, username: "ahmad", token: "abc123" },
  { id: 2, username: "jane", token: "def456" },
];

const authenticate = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) {
    res.status(401).json({
      error: "no token provided",
    });
  }
  const user = users.find((u) => u.token === token);
  if (!user) {
    res.status(401).json({
      error: "invalid token",
    });
  }
  req.user = user;
  next();
};

app.use(express.json());

app.get("/public", (req, res) => {
  res.json({
    message: "welcome to pubic page",
  });
});
app.get("/private", authenticate, (req, res) => {
  res.json({
    message: `welcome to private page ${req.user.username}`,
    user: req.user,
  });
});

app.use((req, res) => {
  res.json({
    error: "page not found",
  });
});

app.listen(PORT, () => {
  console.log(`middleware is runnign on http://localhost:${PORT}`);
});
