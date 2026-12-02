import { useState } from "react";
import {
  Code2,
  Trophy,
  Flame,
  Target,
  CalendarDays,
  Pencil,
} from "lucide-react";

const activities = [
  { title: "Two Sum", topic: "Arrays", difficulty: "Easy", date: "Today" },
  { title: "Valid Parentheses", topic: "Stack", difficulty: "Easy", date: "Yesterday" },
  { title: "Binary Search", topic: "Searching", difficulty: "Medium", date: "2 days ago" },
];

export default function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState("Dileep");
  const [username, setUsername] = useState("dileep_dev");
  const [bio, setBio] = useState("Learning, building, and solving one problem at a time.");

  function saveProfile(event) {
    event.preventDefault();
    setIsEditing(false);
  }

  return (
    <main className="profile-page">
      <section className="profile-hero">
        <div className="profile-avatar-large">D</div>

        <div className="profile-main-info">
          {isEditing ? (
            <form className="profile-edit-form" onSubmit={saveProfile}>
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                aria-label="Name"
                placeholder="Your name"
              />
              <input
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                aria-label="Username"
                placeholder="Username"
              />
              <textarea
                value={bio}
                onChange={(event) => setBio(event.target.value)}
                aria-label="Bio"
                placeholder="Write a short bio"
                rows={3}
              />
              <div className="profile-edit-actions">
                <button type="submit" className="profile-save-btn">
                  Save changes
                </button>
                <button
                  type="button"
                  className="profile-cancel-btn"
                  onClick={() => setIsEditing(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <>
              <p className="profile-eyebrow">CODING PROFILE</p>
              <h1>{name || "Your name"}</h1>
              <p className="profile-username">@{username || "username"}</p>
              <p className="profile-bio">{bio || "Add a short bio about yourself."}</p>
            </>
          )}
        </div>

        {!isEditing && (
          <button
            className="profile-edit-btn"
            onClick={() => setIsEditing(true)}
          >
            <Pencil size={15} />
            Edit profile
          </button>
        )}
      </section>

      <section className="profile-stat-grid">
        <article className="profile-stat-card">
          <span className="profile-stat-icon green"><Code2 size={19} /></span>
          <div>
            <span>Problems solved</span>
            <strong>24</strong>
          </div>
        </article>

        <article className="profile-stat-card">
          <span className="profile-stat-icon orange"><Flame size={19} /></span>
          <div>
            <span>Current streak</span>
            <strong>3 days</strong>
          </div>
        </article>

        <article className="profile-stat-card">
          <span className="profile-stat-icon purple"><Trophy size={19} /></span>
          <div>
            <span>Contests joined</span>
            <strong>2</strong>
          </div>
        </article>

        <article className="profile-stat-card">
          <span className="profile-stat-icon blue"><Target size={19} /></span>
          <div>
            <span>Global rank</span>
            <strong>—</strong>
          </div>
        </article>
      </section>

      <div className="profile-content-grid">
        <section className="profile-panel">
          <div className="profile-section-heading">
            <div>
              <p className="profile-eyebrow">YOUR PROGRESS</p>
              <h2>Problem solving</h2>
            </div>
            <span className="profile-total">24 solved</span>
          </div>

          <div className="profile-progress-row">
            <div className="profile-progress-label">
              <span>Easy</span>
              <strong>15 / 50</strong>
            </div>
            <div className="profile-progress-track">
              <div className="profile-progress-fill easy-fill" style={{ width: "30%" }} />
            </div>
          </div>

          <div className="profile-progress-row">
            <div className="profile-progress-label">
              <span>Medium</span>
              <strong>8 / 100</strong>
            </div>
            <div className="profile-progress-track">
              <div className="profile-progress-fill medium-fill" style={{ width: "8%" }} />
            </div>
          </div>

          <div className="profile-progress-row">
            <div className="profile-progress-label">
              <span>Hard</span>
              <strong>1 / 50</strong>
            </div>
            <div className="profile-progress-track">
              <div className="profile-progress-fill hard-fill" style={{ width: "2%" }} />
            </div>
          </div>
        </section>

        <section className="profile-panel">
          <div className="profile-section-heading">
            <div>
              <p className="profile-eyebrow">KEEP GOING</p>
              <h2>Skills</h2>
            </div>
          </div>

          <div className="profile-skills">
            <span>Arrays</span>
            <span>Strings</span>
            <span>Searching</span>
            <span>Sorting</span>
            <span>Stack</span>
            <span>Linked List</span>
          </div>

          <div className="profile-member-date">
            <CalendarDays size={17} />
            <span>Joined CodeArena recently</span>
          </div>
        </section>
      </div>

      <section className="profile-panel profile-activity-panel">
        <div className="profile-section-heading">
          <div>
            <p className="profile-eyebrow">RECENT WORK</p>
            <h2>Recent activity</h2>
          </div>
          <span className="profile-total">Demo activity</span>
        </div>

        <div className="profile-activity-list">
          {activities.map((activity) => (
            <article className="profile-activity-item" key={activity.title}>
              <span className="profile-activity-icon">
                <Code2 size={18} />
              </span>

              <div className="profile-activity-info">
                <strong>{activity.title}</strong>
                <span>{activity.topic} · {activity.difficulty}</span>
              </div>

              <span className="profile-activity-date">{activity.date}</span>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}