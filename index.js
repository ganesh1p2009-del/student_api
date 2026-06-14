const express = require("express");
const connectDB = require("./config/db");

const app = express();

const studentRoutes = require("./routes/student");

app.use(express.json());

app.use('/student', studentRoutes);

connectDB();

app.get("/", (req, res) => {
  res.send("hello world");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
