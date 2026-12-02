import { useEffect, useMemo, useState } from "react";
import { Search, SlidersHorizontal, ArrowUpRight } from "lucide-react";

export default function Problems({ onSelectProblem }) {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("All");
  const [topic, setTopic] = useState("All");

  useEffect(() => {
    const fetchProblems = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("http://localhost:5000/api/problems");

        if (!response.ok) {
          throw new Error("Could not load problems from the server.");
        }

        const data = await response.json();
        setProblems(data);
      } catch (err) {
        setError(
          "Could not connect to the backend. Make sure your server is running."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProblems();
  }, []);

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
  }, [problems, search, difficulty, topic]);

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

      {loading && (
        <div className="no-problems">
          <p>Loading problems...</p>
        </div>
      )}

      {!loading && error && (
        <div className="no-problems">
          <h3>Backend connection failed</h3>
          <p>{error}</p>
        </div>
      )}

      {!loading && !error && (
        <>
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

                    <td className="acceptance-cell">
                      {problem.acceptance || "—"}
                    </td>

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
        </>
      )}
    </section>
  );
}