const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

app.get("/jobs", (req, res) => {
  res.json([
    { title: "Frontend Developer" },
    { title: "Backend Developer" },
    { title: "Full Stack Developer" }
  ]);
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});