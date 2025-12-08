const express = require("express");
const app = express();
const PORT = 3005;

app.use(express.json());
app.get("/error", (req, res) => {
  console.log(req.header);
  throw new Error("something went wrong");
});

app.use((err, req, res, next) => {
  console.error(`error: ${err.message}`);
  console.error(err.stack);

  res.status(500).json({
    error: "something went wrong",
    message: process.env.NODE_ENV === "development" ? err.message : undefined,
  });
});

app.use((req, res) => {
  res.status(404).send("page not found");
});

app.listen(PORT, () => {
  console.log(`middleware is running in http://localhost:${PORT}`);
});
