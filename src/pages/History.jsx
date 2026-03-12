import { useEffect, useState } from "react";
import { collection, query, where, orderBy, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import styles from "./History.module.css";

export default function History() {
  const { user } = useAuth();
  const nav = useNavigate();
  const [scores, setScores] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchScores() {
      try {
        const q = query(
          collection(db, "scores"),
          where("userId", "==", user.uid),
          orderBy("date", "desc")
        );
        const snap = await getDocs(q);
        setScores(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      } catch (e) {
        console.error(e);
      }
      setLoading(false);
    }
    fetchScores();
  }, [user]);

  const avg = scores.length
    ? Math.round(scores.reduce((s, r) => s + r.pct, 0) / scores.length)
    : 0;

  const best = scores.length ? Math.max(...scores.map(r => r.pct)) : 0;

  return (
    <div className={styles.wrap}>
      <div className={styles.header}>
        <button className={styles.backBtn} onClick={() => nav("/dashboard")}>← Dashboard</button>
        <div className={styles.title}>My History</div>
      </div>

      {loading ? (
        <div style={{ display: "flex", justifyContent: "center", padding: "3rem" }}>
          <div className="spinner" />
        </div>
      ) : scores.length === 0 ? (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>📊</div>
          <div className={styles.emptyTitle}>No attempts yet</div>
          <p className={styles.emptySub}>Complete a quiz to see your history here.</p>
          <button className={styles.startBtn} onClick={() => nav("/dashboard")}>
            Start a quiz →
          </button>
        </div>
      ) : (
        <>
          {/* Stats */}
          <div className={styles.statsRow}>
            <div className={styles.statCard}>
              <div className={styles.statNum}>{scores.length}</div>
              <div className={styles.statLabel}>Attempts</div>
            </div>
            <div className={styles.statCard}>
              <div className={`${styles.statNum} ${styles.blue}`}>{avg}%</div>
              <div className={styles.statLabel}>Average</div>
            </div>
            <div className={styles.statCard}>
              <div className={`${styles.statNum} ${styles.green}`}>{best}%</div>
              <div className={styles.statLabel}>Best</div>
            </div>
          </div>

          {/* List */}
          <div className={styles.list}>
            {scores.map(s => (
              <div key={s.id} className={styles.item}>
                <div className={styles.itemLeft}>
                  <div className={styles.itemTopic}>{s.topicName}</div>
                  <div className={styles.itemDate}>
                    {new Date(s.date).toLocaleDateString("en-US", {
                      month: "short", day: "numeric", year: "numeric"
                    })}
                  </div>
                </div>
                <div className={styles.itemRight}>
                  <div className={`${styles.itemScore} ${
                    s.pct >= 80 ? styles.scoreGreen :
                    s.pct >= 50 ? styles.scoreBlue : styles.scoreRed
                  }`}>
                    {s.score}/{s.total}
                  </div>
                  <div className={styles.itemPct}>{s.pct}%</div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
