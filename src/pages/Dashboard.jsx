import { Link, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useAuth } from "../context/AuthContext";
import { topics } from "../data/questions";
import styles from "./Dashboard.module.css";

export default function Dashboard() {
  const { user } = useAuth();
  const nav = useNavigate();
  const firstName = user?.displayName?.split(" ")[0] || "there";

  async function handleLogout() {
    await signOut(auth);
    nav("/");
  }

  const subjects = [...new Set(topics.map(t => t.subject))];

  return (
    <div className={styles.wrap}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.logo}>CEEPrep</div>
        <div className={styles.headerRight}>
          <Link to="/history" className={styles.historyLink}>📊 My History</Link>
          <button className={styles.logoutBtn} onClick={handleLogout}>Log out</button>
        </div>
      </header>

      <main className={styles.main}>
        {/* Greeting */}
        <div className={styles.greeting}>
          <h1>Hey {firstName}! 👋</h1>
          <p>What do you want to practice today?</p>
        </div>

        {/* Topics by subject */}
        {subjects.map(subject => (
          <div key={subject} className={styles.subjectSection}>
            <div className={styles.subjectLabel}>{subject}</div>
            <div className={styles.topicGrid}>
              {topics.filter(t => t.subject === subject).map(topic => (
                <div
                  key={topic.id}
                  className={topic.comingSoon ? styles.topicCardDisabled : styles.topicCard}
                  onClick={() => !topic.comingSoon && nav(`/quiz/${topic.id}`)}
                >
                  <div className={styles.topicEmoji}>{topic.emoji}</div>
                  <div className={styles.topicInfo}>
                    <div className={styles.topicName}>{topic.name}</div>
                    <div className={styles.topicMeta}>
                      {topic.comingSoon
                        ? "Coming soon"
                        : `${topic.questionCount} questions`}
                    </div>
                  </div>
                  {!topic.comingSoon && (
                    <div className={styles.arrow}>→</div>
                  )}
                  {topic.comingSoon && (
                    <div className={styles.soonBadge}>Soon</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}
