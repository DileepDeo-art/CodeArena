import { useMemo, useState } from "react";

const contests = [
  {
    id: 1,
    title: "CodeSprint Weekly #12",
    platform: "CodeArena",
    type: "Weekly Contest",
    difficulty: "Mixed",
    status: "Upcoming",
    date: "Dec 08, 2026",
    time: "7:00 PM",
    duration: "90 minutes",
    participants: 128,
    description:
      "Solve algorithmic challenges covering arrays, strings, searching, and problem-solving.",
    topics: ["Arrays", "Strings", "Searching"],
  },
  {
    id: 2,
    title: "Data Structures Challenge",
    platform: "CodeArena",
    type: "Practice Contest",
    difficulty: "Medium",
    status: "Live",
    date: "Dec 02, 2026",
    time: "6:00 PM",
    duration: "120 minutes",
    participants: 246,
    description:
      "Test your data structures skills with stacks, queues, linked lists, and trees.",
    topics: ["Stack", "Queue", "Linked List", "Trees"],
  },
  {
    id: 3,
    title: "Beginner's First Contest",
    platform: "CodeArena",
    type: "Beginner Contest",
    difficulty: "Easy",
    status: "Completed",
    date: "Nov 28, 2026",
    time: "5:00 PM",
    duration: "60 minutes",
    participants: 314,
    description:
      "A beginner-friendly contest focused on basic programming and implementation.",
    topics: ["Basics", "Implementation", "Math"],
  },
  {
    id: 4,
    title: "Graph Masters",
    platform: "CodeArena",
    type: "Topic Contest",
    difficulty: "Hard",
    status: "Upcoming",
    date: "Dec 12, 2026",
    time: "8:00 PM",
    duration: "120 minutes",
    participants: 89,
    description:
      "Challenge yourself with graph traversal, shortest paths, and connected components.",
    topics: ["Graphs", "BFS", "DFS", "Dijkstra"],
  },
];

const filters = ["All", "Upcoming", "Live", "Completed"];

export default function Contest() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedContest, setSelectedContest] = useState(null);
  const [registeredIds, setRegisteredIds] = useState([]);

  const filteredContests = useMemo(() => {
    const query = search.trim().toLowerCase();

    return contests.filter((contest) => {
      const matchesFilter =
        activeFilter === "All" || contest.status === activeFilter;

      const matchesSearch =
        !query ||
        contest.title.toLowerCase().includes(query) ||
        contest.type.toLowerCase().includes(query) ||
        contest.topics.some((topic) => topic.toLowerCase().includes(query));

      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, search]);

  function toggleRegistration(contestId) {
    setRegisteredIds((current) =>
      current.includes(contestId)
        ? current.filter((id) => id !== contestId)
        : [...current, contestId]
    );
  }

  if (selectedContest) {
    const isRegistered = registeredIds.includes(selectedContest.id);

    return (
      <main className="contest-page">
        <button
          className="contest-back-btn"
          onClick={() => setSelectedContest(null)}
        >
          ← Back to contests
        </button>

        <section className="contest-detail-card">
          <div className="contest-detail-top">
            <span className={`contest-status ${selectedContest.status.toLowerCase()}`}>
              {selectedContest.status}
            </span>
            <span className="contest-type">{selectedContest.type}</span>
          </div>

          <h1>{selectedContest.title}</h1>
          <p className="contest-detail-description">
            {selectedContest.description}
          </p>

          <div className="contest-detail-stats">
            <div>
              <span>Date</span>
              <strong>{selectedContest.date}</strong>
            </div>
            <div>
              <span>Start time</span>
              <strong>{selectedContest.time}</strong>
            </div>
            <div>
              <span>Duration</span>
              <strong>{selectedContest.duration}</strong>
            </div>
            <div>
              <span>Participants</span>
              <strong>{selectedContest.participants}</strong>
            </div>
          </div>

          <div className="contest-detail-topics">
            <h3>Topics covered</h3>
            <div className="contest-topic-list">
              {selectedContest.topics.map((topic) => (
                <span key={topic}>{topic}</span>
              ))}
            </div>
          </div>

          <button
            className={`contest-register-btn ${isRegistered ? "registered" : ""}`}
            onClick={() => toggleRegistration(selectedContest.id)}
            disabled={selectedContest.status === "Completed"}
          >
            {selectedContest.status === "Completed"
              ? "Contest completed"
              : isRegistered
              ? "Registered ✓"
              : "Register for contest"}
          </button>

          {isRegistered && (
            <p className="contest-demo-note">
              Demo registration saved for this page session.
            </p>
          )}
        </section>
      </main>
    );
  }

  return (
    <main className="contest-page">
      <header className="contest-header">
        <div>
          <p className="contest-eyebrow">COMPETE & IMPROVE</p>
          <h1>Contests</h1>
          <p className="contest-subtitle">
            Take on challenges, track your progress, and sharpen your skills.
          </p>
        </div>

        <div className="contest-header-icon">🏆</div>
      </header>

      <section className="contest-summary-grid">
        <div className="contest-summary-card">
          <span>All contests</span>
          <strong>{contests.length}</strong>
        </div>
        <div className="contest-summary-card">
          <span>Live now</span>
          <strong>{contests.filter((item) => item.status === "Live").length}</strong>
        </div>
        <div className="contest-summary-card">
          <span>Upcoming</span>
          <strong>{contests.filter((item) => item.status === "Upcoming").length}</strong>
        </div>
        <div className="contest-summary-card">
          <span>Registered</span>
          <strong>{registeredIds.length}</strong>
        </div>
      </section>

      <section className="contest-list-section">
        <div className="contest-list-heading">
          <div>
            <h2>Explore contests</h2>
            <p>Find a contest that matches your level.</p>
          </div>

          <input
            className="contest-search"
            type="search"
            placeholder="Search contests or topics..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <div className="contest-filter-row">
          {filters.map((filter) => (
            <button
              key={filter}
              className={`contest-filter-btn ${
                activeFilter === filter ? "active" : ""
              }`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        {filteredContests.length > 0 ? (
          <div className="contest-card-grid">
            {filteredContests.map((contest) => (
              <article className="contest-card" key={contest.id}>
                <div className="contest-card-top">
                  <span className={`contest-status ${contest.status.toLowerCase()}`}>
                    {contest.status}
                  </span>
                  <span className="contest-card-type">{contest.type}</span>
                </div>

                <h3>{contest.title}</h3>
                <p className="contest-card-description">
                  {contest.description}
                </p>

                <div className="contest-card-meta">
                  <span>📅 {contest.date}</span>
                  <span>◷ {contest.duration}</span>
                  <span>♙ {contest.participants} participants</span>
                </div>

                <div className="contest-topic-list">
                  {contest.topics.slice(0, 3).map((topic) => (
                    <span key={topic}>{topic}</span>
                  ))}
                </div>

                <div className="contest-card-footer">
                  <span className="contest-difficulty">
                    {contest.difficulty}
                  </span>
                  <button onClick={() => setSelectedContest(contest)}>
                    View details →
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="contest-empty-state">
            <span>🔎</span>
            <h3>No contests found</h3>
            <p>Try another search term or select a different filter.</p>
            <button
              onClick={() => {
                setSearch("");
                setActiveFilter("All");
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </section>
    </main>
  );
}