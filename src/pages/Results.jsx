import { useLocation, useNavigate } from "react-router-dom";
import styles from "./Results.module.css";

export default function Results() {
  const { state } = useLocation();
  const nav = useNavigate();

  if (!state?.answers) { nav("/dashboard"); return null; }

  const { answers, topicName } = state;
  const correct = answers.filter(a => a.isCorrect).length;
  const wrong = answers.filter(a => !a.isCorrect && !a.skipped).length;
  const skipped = answers.filter(a => a.skipped).length;
  const pct = Math.round((correct / answers.length) * 100);

  let emoji = "📚", msg = "Keep practicing!";
  if (pct >= 80) { emoji = "🎉"; msg = "Excellent work!"; }
  else if (pct >= 60) { emoji = "💪"; msg = "Good effort!"; }
  else if (pct >= 40) { emoji = "📖"; msg = "Keep going!"; }

  return (
    <div className={styles.wrap}>
      <div className={styles.header}>
        <button className={styles.backBtn} onClick={() => nav("/dashboard")}>← Dashboard</button>
      </div>

      {/* Score */}
      <div className={styles.scoreCard}>
        <div className={styles.emoji}>{emoji}</div>
        <div className={styles.scoreNum}>{correct}<span>/{answers.length}</span></div>
        <div className={styles.scoreMsg}>{msg}</div>
        <div className={styles.scoreSub}>{pct}% · {topicName}</div>
        <div className={styles.statsRow}>
          <div className={styles.stat}>
            <div className={`${styles.statNum} ${styles.green}`}>{correct}</div>
            <div className={styles.statLabel}>Correct</div>
          </div>
          <div className={styles.statLine} />
          <div className={styles.stat}>
            <div className={`${styles.statNum} ${styles.red}`}>{wrong}</div>
            <div className={styles.statLabel}>Wrong</div>
          </div>
          <div className={styles.statLine} />
          <div className={styles.stat}>
            <div className={`${styles.statNum} ${styles.gray}`}>{skipped}</div>
            <div className={styles.statLabel}>Skipped</div>
          </div>
        </div>
      </div>

      {/* Review */}
      <div className={styles.reviewTitle}>Answer Review</div>
      <div className={styles.reviewList}>
        {answers.map((ans, i) => (
          <div key={i} className={
            ans.isCorrect ? styles.itemCorrect :
            ans.skipped ? styles.itemSkipped : styles.itemWrong
          }>
            <div className={styles.itemHeader}>
              <span className={styles.qNum}>Q{i + 1}</span>
              <span className={
                ans.isCorrect ? styles.badgeCorrect :
                ans.skipped ? styles.badgeSkipped : styles.badgeWrong
              }>
                {ans.isCorrect ? "✓ Correct" : ans.skipped ? "Skipped" : "✗ Wrong"}
              </span>
            </div>
            <p className={styles.qText}>{ans.q}</p>
            <div className={styles.opts}>
              {ans.options.map(opt => (
                <div key={opt} className={
                  opt === ans.correct ? styles.optCorrect :
                  opt === ans.chosen ? styles.optWrong : styles.optNeutral
                }>
                  {opt === ans.correct && "✓ "}
                  {opt === ans.chosen && opt !== ans.correct && "✗ "}
                  {opt}
                </div>
              ))}
            </div>
            {!ans.isCorrect && !ans.skipped && (
              <div className={styles.exp}>
                <strong>Explanation: </strong>{ans.explanation}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className={styles.actions}>
        <button className={styles.retryBtn} onClick={() => nav(-1)}>Retry Quiz</button>
        <button className={styles.dashBtn} onClick={() => nav("/dashboard")}>Back to Dashboard</button>
      </div>
    </div>
  );
}
