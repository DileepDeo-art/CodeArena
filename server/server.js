const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const problems = [
  {
    id: 1,
    title: "Two Sum",
    difficulty: "Easy",
    topic: "Arrays",
    description: "Find two numbers in the array that add up to the target.",
  },
  {
    id: 2,
    title: "Reverse String",
    difficulty: "Easy",
    topic: "Strings",
    description: "Reverse the given string.",
  },
  {
    id: 3,
    title: "Binary Search",
    difficulty: "Easy",
    topic: "Searching",
    description: "Find the target in a sorted array.",
  },
];

app.get("/", (req, res) => {
  res.send("CodeArena backend is running!");
});

app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "CodeArena API is working" });
});

app.get("/api/problems", (req, res) => {
  res.json(problems);
});

app.listen(PORT, () => {
  console.log(`CodeArena backend running at http://localhost:${PORT}`);
});