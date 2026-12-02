import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, ArrowUpRight } from "lucide-react";

const problems = [
  {
    id: 1,
    title: "Two Sum",
    difficulty: "Easy",
    topic: "Array",
    acceptance: "48.2%",
    description:
      "Given an array of integers and a target, return the indices of two numbers that add up to the target.",
    input: "An integer array nums and an integer target.",
    output: "The indices of the two numbers whose sum equals target.",
    example: "nums = [2, 7, 11, 15], target = 9\nOutput: [0, 1]",
  },
  {
    id: 2,
    title: "Reverse a String",
    difficulty: "Easy",
    topic: "String",
    acceptance: "72.4%",
    description: "Given a string, return the string in reverse order.",
    input: "A string s.",
    output: "The reversed string.",
    example: 'Input: "hello"\nOutput: "olleh"',
  },
  {
    id: 3,
    title: "Valid Parentheses",
    difficulty: "Easy",
    topic: "Stack",
    acceptance: "41.7%",
    description:
      "Determine whether every opening bracket has a matching closing bracket in the correct order.",
    input: "A string containing brackets: (), {}, and [].",
    output: "Return true if the brackets are valid; otherwise return false.",
    example: 'Input: "()[]{}"\nOutput: true',
  },
  {
    id: 4,
    title: "Binary Search",
    difficulty: "Easy",
    topic: "Binary Search",
    acceptance: "54.1%",
    description:
      "Find the position of a target value in a sorted array using binary search.",
    input: "A sorted integer array nums and an integer target.",
    output: "The target index, or -1 if it is not present.",
    example: "nums = [-1, 0, 3, 5, 9], target = 9\nOutput: 4",
  },
  {
    id: 5,
    title: "Maximum Subarray",
    difficulty: "Medium",
    topic: "Dynamic Programming",
    acceptance: "49.6%",
    description:
      "Find the contiguous subarray with the largest possible sum and return that sum.",
    input: "An integer array nums.",
    output: "The maximum subarray sum.",
    example: "nums = [-2, 1, -3, 4, -1, 2, 1]\nOutput: 6",
  },
  {
    id: 6,
    title: "Merge Two Sorted Lists",
    difficulty: "Medium",
    topic: "Linked List",
    acceptance: "62.8%",
    description:
      "Merge two sorted linked lists into one sorted linked list.",
    input: "The heads of two sorted linked lists.",
    output: "The head of the merged sorted list.",
    example:
      "list1 = [1, 2, 4], list2 = [1, 3, 4]\nOutput: [1, 1, 2, 3, 4, 4]",
  },
  {
    id: 7,
    title: "Climbing Stairs",
    difficulty: "Easy",
    topic: "Dynamic Programming",
    acceptance: "52.9%",
    description:
      "Count the number of distinct ways to reach the top when you can climb one or two steps at a time.",
    input: "A positive integer n representing the number of steps.",
    output: "The number of distinct ways to reach the top.",
    example: "Input: 4\nOutput: 5",
  },
  {
    id: 8,
    title: "Longest Substring Without Repeating Characters",
    difficulty: "Medium",
    topic: "Sliding Window",
    acceptance: "35.5%",
    description:
      "Find the length of the longest substring that contains no repeated characters.",
    input: "A string s.",
    output:
      "The length of the longest substring without repeating characters.",
    example: 'Input: "abcabcbb"\nOutput: 3',
  },
];

export default function Problems({ onSelectProblem }) {
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("All");
  const [topic, setTopic] = useState("All");

  const topics = [
    "All",
    ...new Set(problems.map((problem) => problem.topic)),
  ];

  const filteredProblems = useMemo(() => {
    const query = search.trim().toLowerCase();

    return problems.filter((problem) => {
      const matchesSearch =
        !query ||
        problem.title.toLowerCase().includes(query) ||
        problem.topic.toLowerCase().includes(query);

      const matchesDifficulty =
        difficulty === "All" || problem.difficulty === difficulty;

      const matchesTopic = topic === "All" || problem.topic === topic;

      return matchesSearch && matchesDifficulty && matchesTopic;
    });
  }, [search, difficulty, topic]);

  return (
    <section className="problems-page">
      <div className="page-intro">
        <div>
          <p className="eyebrow">PRACTICE ARENA</p>
          <h1>Problems</h1>
          <p>Pick a challenge and improve your coding skills.</p>
        </div>

        <div className="problem-count">
          <strong>{problems.length}</strong>
          <span>Practice problems</span>
        </div>
      </div>

      <div className="problem-toolbar">
        <label className="problem-search">
          <Search size={18} />
          <input
            type="search"
            placeholder="Search problems or topics..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>

        <label className="filter-control">
          <SlidersHorizontal size={17} />
          <select
            value={difficulty}
            onChange={(event) => setDifficulty(event.target.value)}
            aria-label="Filter by difficulty"
          >
            <option value="All">All difficulties</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </label>

        <label className="filter-control">
          <select
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
            aria-label="Filter by topic"
          >
            {topics.map((item) => (
              <option key={item} value={item}>
                {item === "All" ? "All topics" : item}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="problems-table-wrap">
        <table className="problems-table">
          <thead>
            <tr>
              <th>Status</th>
              <th>Problem</th>
              <th>Topic</th>
              <th>Difficulty</th>
              <th>Acceptance</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {filteredProblems.map((problem) => (
              <tr
                key={problem.id}
                className="problem-row"
                onClick={() => onSelectProblem?.(problem)}
              >
                <td>
                  <span className="problem-status-dot" />
                </td>

                <td>
                  <button
                    className="problem-title-button"
                    onClick={(event) => {
                      event.stopPropagation();
                      onSelectProblem?.(problem);
                    }}
                  >
                    {problem.id}. {problem.title}
                  </button>
                </td>

                <td>
                  <span className="topic-chip">{problem.topic}</span>
                </td>

                <td>
                  <span
                    className={`difficulty-chip ${problem.difficulty.toLowerCase()}`}
                  >
                    {problem.difficulty}
                  </span>
                </td>

                <td className="acceptance-cell">{problem.acceptance}</td>

                <td>
                  <button
                    className="problem-open-button"
                    aria-label={`Open ${problem.title}`}
                    onClick={(event) => {
                      event.stopPropagation();
                      onSelectProblem?.(problem);
                    }}
                  >
                    <ArrowUpRight size={17} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredProblems.length === 0 && (
          <div className="no-problems">
            <h3>No problems found</h3>
            <p>Try another search or change the filters.</p>
            <button
              className="text-button"
              onClick={() => {
                setSearch("");
                setDifficulty("All");
                setTopic("All");
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </div>

      <p className="problems-footnote">
        Showing {filteredProblems.length} of {problems.length} problems
      </p>
    </section>
  );
}