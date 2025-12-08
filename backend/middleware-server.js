const express = require("express");
const app = express();
const PORT = 3004;

app.use((req, res, next) => {
  console.log("method:", req.method);
  console.log("url:", req.url);
  console.log("header:", req.header);
  console.log("time:", new Date().toISOString());
  console.log("---------------");
  req.requestTime = new Date().toISOString();

  next();
});

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "hello from express",
    time: req.requestTime,
  });
});

app.post("/api/data", (req, res) => {
  console.log("data recieved", req.body);
  res.json({
    recieved: req.body,
    time: req.requestTime,
  });
});
app.listen(PORT, () => {
  console.log(`middleware is running on http://localhost:${PORT}`);
});
