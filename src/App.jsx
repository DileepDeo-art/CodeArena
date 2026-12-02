import { useState } from "react";
import {
  Code2,
  LayoutDashboard,
  BookOpen,
  Trophy,
  UserRound,
  LogOut,
} from "lucide-react";

import Auth from "./Auth";
import Profile from "./Profile";
import Problems from "./Problems";
import Workspace from "./Workspace";
import Contest from "./Contest";
import "./App.css";

function Dashboard({ onOpenProblems, onOpenContests, user }) {
  return (
    <section className="dashboard-page">
      <div className="hero-card">
        <p className="eyebrow">YOUR CODING JOURNEY</p>
        <h1>
          Practice. Improve. <span>Compete.</span>
        </h1>
        <p className="hero-description">
          Sharpen your problem-solving skills with coding challenges and track
          your progress as you learn.
        </p>

        <button className="primary-button" onClick={onOpenProblems}>
          Explore Problems <span>→</span>
        </button>
      </div>

      <div className="dashboard-stats">
        <article className="stat-card">
          <span className="stat-label">Problems solved</span>
          <strong>0</strong>
          <small>Start solving to build your streak</small>
        </article>

        <article className="stat-card">
          <span className="stat-label">Current streak</span>
          <strong>0 days</strong>
          <small>Consistency is the key</small>
        </article>

        <article className="stat-card">
          <span className="stat-label">Your rank</span>
          <strong>—</strong>
          <small>Keep practicing to climb up</small>
        </article>
      </div>

      <div className="section-heading">
        <div>
          <p className="eyebrow">GET STARTED</p>
          <h2>Ready for a challenge?</h2>
        </div>

        <button className="text-button" onClick={onOpenProblems}>
          View all problems →
        </button>
      </div>

      <button className="start-card" onClick={onOpenProblems}>
        <div className="start-card-icon">
          <Code2 size={24} />
        </div>

        <div className="start-card-content">
          <h3>Start with your first problem</h3>
          <p>Choose a challenge and start writing code.</p>
        </div>

        <span className="start-arrow">→</span>
      </button>

      <button className="start-card" onClick={onOpenContests}>
        <div className="start-card-icon">
          <Trophy size={24} />
        </div>

        <div className="start-card-content">
          <h3>Compete in a contest</h3>
          <p>Explore coding contests and challenge yourself.</p>
        </div>

        <span className="start-arrow">→</span>
      </button>

      <p className="dashboard-welcome">Welcome to CodeArena, {user.name}!</p>
    </section>
  );
}

function ComingSoon({ page, onOpenProblems }) {
  return (
    <section className="coming-soon">
      <div className="coming-soon-icon">
        <Code2 size={28} />
      </div>

      <h2>{page} is coming soon</h2>
      <p>This section is not available yet. Keep practicing in Problems.</p>

      <button className="primary-button" onClick={onOpenProblems}>
        Go to Problems →
      </button>
    </section>
  );
}

export default function App() {
  const [user, setUser] = useState(null);
  const [activePage, setActivePage] = useState("Dashboard");
  const [selectedProblem, setSelectedProblem] = useState(null);

  const handleAuthSuccess = (userData) => {
    setUser(userData);
    setActivePage("Dashboard");
    setSelectedProblem(null);
  };

  const handleLogout = () => {
    setUser(null);
    setActivePage("Dashboard");
    setSelectedProblem(null);
  };

  const openProblems = () => {
    setSelectedProblem(null);
    setActivePage("Problems");
  };

  const openContests = () => {
    setSelectedProblem(null);
    setActivePage("Contests");
  };

  const openProblem = (problem) => {
    if (!problem) return;

    setSelectedProblem(problem);
    setActivePage("Problems");
  };

  const backToProblems = () => {
    setSelectedProblem(null);
    setActivePage("Problems");
  };

  const navigate = (page) => {
    setSelectedProblem(null);
    setActivePage(page);
  };

  if (!user) {
    return <Auth onAuthSuccess={handleAuthSuccess} />;
  }

  const displayName = user.name || user.email?.split("@")[0] || "User";
  const avatarLetter = displayName.charAt(0).toUpperCase();

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <button
          className="brand"
          onClick={() => navigate("Dashboard")}
          aria-label="Go to dashboard"
        >
          <span className="brand-mark">
            <Code2 size={23} />
          </span>
          <span>
            Code<span className="brand-accent">Arena</span>
          </span>
        </button>

        <div className="sidebar-label">MENU</div>

        <nav className="sidebar-nav">
          <button
            className={`nav-item ${activePage === "Dashboard" ? "active" : ""}`}
            onClick={() => navigate("Dashboard")}
          >
            <LayoutDashboard size={19} />
            Dashboard
          </button>

          <button
            className={`nav-item ${activePage === "Problems" ? "active" : ""}`}
            onClick={openProblems}
          >
            <BookOpen size={19} />
            Problems
          </button>

          <button
            className={`nav-item ${activePage === "Contests" ? "active" : ""}`}
            onClick={openContests}
          >
            <Trophy size={19} />
            Contests
          </button>

          <button
            className={`nav-item ${activePage === "Profile" ? "active" : ""}`}
            onClick={() => navigate("Profile")}
          >
            <UserRound size={19} />
            Profile
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-mini-icon">
            <Code2 size={18} />
          </div>
          <div>
            <strong>Keep learning</strong>
            <p>One problem at a time.</p>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div>
            <p className="topbar-label">CODEARENA / {activePage.toUpperCase()}</p>
            <h2>{selectedProblem ? "Problem Workspace" : activePage}</h2>
          </div>

          <div className="topbar-user">
            <div className="topbar-user-info">
              <strong>{displayName}</strong>
              <span>{user.email}</span>
            </div>

            <div className="user-avatar" title={displayName}>
              {avatarLetter}
            </div>

            <button
              className="logout-button"
              onClick={handleLogout}
              title="Log out"
              aria-label="Log out"
            >
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </div>
        </header>

        {selectedProblem ? (
          <Workspace problem={selectedProblem} onBack={backToProblems} />
        ) : activePage === "Problems" ? (
          <Problems onSelectProblem={openProblem} />
        ) : activePage === "Contests" ? (
          <Contest />
        ) : activePage === "Profile" ? (
          <Profile />
        ) : activePage === "Dashboard" ? (
          <Dashboard
            onOpenProblems={openProblems}
            onOpenContests={openContests}
            user={user}
          />
        ) : (
          <ComingSoon page={activePage} onOpenProblems={openProblems} />
        )}
      </main>
    </div>
  );
}