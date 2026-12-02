import { useState } from "react";
import "./Auth.css";

export default function Auth({ onAuthSuccess }) {
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  const isSignup = mode === "signup";

  function switchMode(nextMode) {
    setMode(nextMode);
    setMessage("");
  }

  function handleSubmit(event) {
    event.preventDefault();
    setMessage("");

    if (isSignup && password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    // Demo login only. Real account verification will be added with the backend.
    onAuthSuccess?.({
      name: isSignup ? name.trim() : email.split("@")[0],
      email: email.trim(),
    });
  }

  return (
    <main className="auth-page">
      <div className="auth-background" aria-hidden="true">
        <span className="auth-orb auth-orb-one" />
        <span className="auth-orb auth-orb-two" />
        <span className="auth-orb auth-orb-three" />
        <div className="auth-grid" />
      </div>

      <section className="auth-brand">
        <div className="auth-brand-top">
          <div className="auth-logo">&lt;/&gt;</div>
          <span>CodeArena</span>
        </div>

        <div className="auth-brand-content">
          <p className="auth-eyebrow">YOUR NEXT CHAPTER STARTS HERE</p>
          <h1>
            Think in code.
            <br />
            <span>Build your future.</span>
          </h1>
          <p className="auth-brand-copy">
            Sharpen your skills, solve real challenges, and turn daily practice
            into progress.
          </p>

          <div className="auth-feature-list">
            <div>
              <span className="auth-feature-check">✓</span>
              <span>Practice problems at your own pace</span>
            </div>
            <div>
              <span className="auth-feature-check">✓</span>
              <span>Track your coding journey</span>
            </div>
            <div>
              <span className="auth-feature-check">✓</span>
              <span>Take on coding contests</span>
            </div>
          </div>
        </div>

        <div className="auth-brand-footer">
          <span className="auth-status-dot" />
          Built for curious minds and future builders
        </div>
      </section>

      <section className="auth-panel">
        <div className="auth-card" key={mode}>
          <div className="auth-mobile-logo">
            <div className="auth-logo">&lt;/&gt;</div>
            <span>CodeArena</span>
          </div>

          <div className="auth-heading">
            <p className="auth-kicker">
              {isSignup ? "START YOUR JOURNEY" : "WELCOME BACK"}
            </p>
            <h2>{isSignup ? "Create your account" : "Sign in to CodeArena"}</h2>
            <p className="auth-subtitle">
              {isSignup
                ? "Your next coding milestone starts here."
                : "Pick up where you left off."}
            </p>
          </div>

          <div className="auth-tabs">
            <button
              type="button"
              className={!isSignup ? "active" : ""}
              onClick={() => switchMode("login")}
            >
              Login
            </button>
            <button
              type="button"
              className={isSignup ? "active" : ""}
              onClick={() => switchMode("signup")}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            {isSignup && (
              <label className="auth-field auth-field-enter">
                <span>Full name</span>
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  autoComplete="name"
                  required
                />
              </label>
            )}

            <label className="auth-field">
              <span>Email address</span>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                required
              />
            </label>

            <label className="auth-field">
              <span>Password</span>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete={isSignup ? "new-password" : "current-password"}
                minLength={6}
                required
              />
            </label>

            {isSignup && (
              <label className="auth-field auth-field-enter">
                <span>Confirm password</span>
                <input
                  type="password"
                  placeholder="Re-enter your password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  autoComplete="new-password"
                  minLength={6}
                  required
                />
              </label>
            )}

            {message && <p className="auth-message">{message}</p>}

            <button className="auth-submit" type="submit">
              <span>{isSignup ? "Create account" : "Login to CodeArena"}</span>
              <span className="auth-submit-arrow">→</span>
            </button>
          </form>

          <p className="auth-switch">
            {isSignup ? "Already have an account?" : "New to CodeArena?"}{" "}
            <button
              type="button"
              onClick={() => switchMode(isSignup ? "login" : "signup")}
            >
              {isSignup ? "Login" : "Create an account"}
            </button>
          </p>

          <p className="auth-disclaimer">
            Demo interface: account verification is not connected yet.
          </p>
        </div>
      </section>
    </main>
  );
}