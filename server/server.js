const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;
const DATA_FILE = path.join(__dirname, "problems.json");

app.use(cors());
app.use(express.json());

const initialProblems = [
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
  {
    id: 4,
    title: "Palindrome Number",
    difficulty: "Easy",
    topic: "Math",
    description: "Check whether an integer reads the same backward.",
  },
];

function loadProblems() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
    }
  } catch (error) {
    console.error("Could not read problems.json:", error.message);
  }

  fs.writeFileSync(DATA_FILE, JSON.stringify(initialProblems, null, 2));
  return [...initialProblems];
}

let problems = loadProblems();

function saveProblems() {
  fs.writeFileSync(DATA_FILE, JSON.stringify(problems, null, 2));
}

app.get("/", (req, res) => {
  res.send("CodeArena backend is running!");
});

app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "CodeArena API is working" });
});

app.get("/api/problems", (req, res) => {
  res.json(problems);
});

app.post("/api/problems", (req, res) => {
  const { title, difficulty, topic, description } = req.body;

  if (!title || !difficulty || !topic || !description) {
    return res.status(400).json({
      message: "Title, difficulty, topic, and description are required",
    });
  }

  const newProblem = {
    id: problems.length
      ? Math.max(...problems.map((problem) => problem.id)) + 1
      : 1,
    title,
    difficulty,
    topic,
    description,
  };

  problems.push(newProblem);
  saveProblems();

  res.status(201).json({
    message: "Problem added successfully",
    problem: newProblem,
  });
});

app.listen(PORT, () => {
  console.log(`CodeArena backend running at http://localhost:${PORT}`);
});