import { Link } from "react-router-dom";
import styles from "./Landing.module.css";

export default function Landing() {
  return (
    <div className={styles.wrap}>
      <nav className={styles.nav}>
        <div className={styles.logo}>CEEPrep</div>
        <div className={styles.navLinks}>
          <Link to="/login" className={styles.loginLink}>Log in</Link>
          <Link to="/signup" className={styles.signupBtn}>Get started</Link>
        </div>
      </nav>

      <main className={styles.hero}>
        <div className={styles.badge}>🇳🇵 Built for Nepal CEE students</div>
        <h1 className={styles.title}>
          Your personal<br />
          <span>CEE coach</span><br />
          is here.
        </h1>
        <p className={styles.sub}>
          Practice with real past paper questions. Get instant feedback.
          Track your progress. Crack CEE.
        </p>
        <Link to="/signup" className={styles.ctaBtn}>
          Start practicing for free →
        </Link>
        <p className={styles.ctaNote}>No credit card. 100% free.</p>
      </main>

      <div className={styles.features}>
        {[
          { icon: "⚡", title: "Instant Feedback", desc: "Know right or wrong immediately after every answer" },
          { icon: "📊", title: "Track Progress", desc: "See your score history and improvement over time" },
          { icon: "📚", title: "All Subjects", desc: "Biology, Physics, Chemistry & Math — all in one place" },
        ].map((f) => (
          <div key={f.title} className={styles.featureCard}>
            <div className={styles.featureIcon}>{f.icon}</div>
            <div className={styles.featureTitle}>{f.title}</div>
            <div className={styles.featureDesc}>{f.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
