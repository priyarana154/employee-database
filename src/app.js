const express = require("express");
const app = express();
const postmodel = require("./db/model/post.model");

app.get("/", (req, res) => {
  res.send("Server Running");
});

app.use(express.json());

// CREATE
app.post("/add-employee", async (req, res) => {
  const data = await postmodel.create(req.body);

  res.json({
    message: "Employee Added",
    data,
  });
});

// READ
app.get("/employees", async (req, res) => {
  const data = await postmodel.find();

  res.json(data);
});

// UPDATE
app.put("/update-employee/:id", async (req, res) => {
  const data = await postmodel.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json({
    message: "Employee Updated",
    data,
  });
});

// DELETE
app.delete("/delete-employee/:id", async (req, res) => {
  await postmodel.findByIdAndDelete(req.params.id);

  res.json({
    message: "Employee Deleted",
  });
});

module.exports = app;
