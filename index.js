const mongoose = require("mongoose");
const express = require("express");
const cors = require("cors");
require("dotenv").config();

// Create Instance
const app = express();

// Use Middleware for cors and understand req in the form of Json
app.use(cors());
app.use(express.json());

// Create connect to db

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connection stablish");
  })
  .catch(() => console.log("Error During DB connection"));

// API Call
app.get("/ayush", (req, res) => {
  res.send("Backend is running fine");
});

app.use("/api/coders", require("./routes/coders.router"));

app.listen(process.env.PORT, () => {
  console.log(`Server is running on ${process.env.PORT}`);
  return;
});
