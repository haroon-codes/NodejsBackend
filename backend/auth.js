const express = require("express");
const app = express();
const PORT = 3003;

app.use((req, res, next) => {
  const user = { id: 1, isAdmin: true, name: "ahmad" };
  req.user = user;
  next();
});
app.get(
  "/admin",
  (req, res, next) => {
    if (!req.user.isAdmin) {
      res.status(403).send("request denied");
    }
    next();
  },
  (req, res) => {
    res.send(`welcome to admin page ${req.user.name}`);
  }
);

app.use((req, res) => {
  res.send("route not found");
});

app.listen(PORT, () => {
  console.log(`middleware is running on http://localhost:${PORT}`);
});
