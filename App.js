const express = require("express");
const app = express();
const port = 4000;

let todos = [];

app.use(express.json());

app.post("/add", (req, res) => {
  todos.push(req.body);
  res.json({ message: "Todo added", todos });
});

app.get("/list", (req, res) => {
  res.json(todos);
});

app.listen(port, () => {
  console.log(`Todo API running on http://localhost:${port}`);
});
