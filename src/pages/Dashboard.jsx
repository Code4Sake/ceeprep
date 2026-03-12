import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useAuth } from "../context/AuthContext";
import { topics } from "../data/questions";
import styles from "./Dashboard.module.css";

const SUBJECTS = ["All", "Biology", "Physics", "Chemistry", "Math"];

export default function Dashboard() {
  const { user } = useAuth();
  const nav = useNavigate();
  const firstName = user?.displayName?.split(" ")[0] || "there";

  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");

  async function handleLogout() {
    await signOut(auth);
    nav("/");
  }

  const filtered = topics.filter(t => {
    const matchTab = activeTab === "All" || t.subject === activeTab;
    const matchSearch = t.name.toLowerCase().includes(search.toLowerCase());
    return matchTab && matchSearch;
  });

  return (
    <div className={styles.wrap}>
      <header className={styles.header}>
        <div className={styles.logo}>CEEPrep</div>
        <div className={styles.headerRight}>
          <Link to="/history" className={styles.historyLink}>📊 History</Link>
          <button className={styles.logoutBtn} onClick={handleLogout}>Log out</button>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.greeting}>
          <h1>Hey {firstName}! 👋</h1>
          <p>What do you want to practice today?</p>
        </div>

        {/* Search */}
        <div className={styles.searchWrap}>
          <span className={styles.searchIcon}>🔍</span>
          <input
            className={styles.searchInput}
            type="text"
            placeholder="Search topics..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {search && (
            <button className={styles.clearBtn} onClick={() => setSearch("")}>✕</button>
          )}
        </div>

        {/* Subject Tabs */}
        <div className={styles.tabs}>
          {SUBJECTS.map(s => (
            <button
              key={s}
              className={activeTab === s ? styles.tabActive : styles.tab}
              onClick={() => { setActiveTab(s); setSearch(""); }}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Topics */}
        {filtered.length === 0 ? (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>🔍</div>
            <p>No topics found for "<strong>{search}</strong>"</p>
          </div>
        ) : (
          <div className={styles.topicList}>
            {filtered.map(topic => (
              <div
                key={topic.id}
                className={topic.comingSoon ? styles.topicCardDisabled : styles.topicCard}
                onClick={() => !topic.comingSoon && nav(`/quiz/${topic.id}`)}
              >
                <div className={styles.topicEmoji}>{topic.emoji}</div>
                <div className={styles.topicInfo}>
                  <div className={styles.topicName}>{topic.name}</div>
                  <div className={styles.topicMeta}>
                    {topic.comingSoon ? "Coming soon" : `${topic.questionCount} questions`}
                  </div>
                </div>
                {!topic.comingSoon && <div className={styles.arrow}>→</div>}
                {topic.comingSoon && <div className={styles.soonBadge}>Soon</div>}
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
