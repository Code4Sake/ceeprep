import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";
import { questions, topics } from "../data/questions";
import styles from "./Quiz.module.css";

const LABELS = ["A", "B", "C", "D"];

export default function Quiz() {
  const { topicId } = useParams();
  const { user } = useNavigate();
  const nav = useNavigate();
  const { user: authUser } = useAuth();

  const topicQuestions = questions[topicId] || [];
  const topic = topics.find(t => t.id === topicId);

  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [allAnswers, setAllAnswers] = useState([]);

  const q = topicQuestions[current];
  const isLast = current === topicQuestions.length - 1;

  if (!topic || topicQuestions.length === 0) {
    return (
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <p>Topic not found.</p>
        <button onClick={() => nav("/dashboard")} style={{ marginTop: "1rem", color: "#4f46e5" }}>
          ← Back
        </button>
      </div>
    );
  }

  function handleSelect(opt) {
    if (revealed) return;
    setSelected(opt);
    setRevealed(true);
  }

  async function handleNext() {
    const entry = {
      q: q.q,
      options: q.options,
      chosen: selected,
      correct: q.answer,
      explanation: q.explanation,
      isCorrect: selected === q.answer,
      skipped: selected === null,
    };
    const updated = [...allAnswers, entry];

    if (isLast) {
      // Save to Firestore
      try {
        const correct = updated.filter(a => a.isCorrect).length;
        await addDoc(collection(db, "scores"), {
          userId: authUser.uid,
          userName: authUser.displayName,
          topicId,
          topicName: topic.name,
          score: correct,
          total: updated.length,
          pct: Math.round((correct / updated.length) * 100),
          date: new Date().toISOString(),
          answers: updated,
        });
      } catch (e) {
        console.error("Could not save score", e);
      }
      nav("/results", { state: { answers: updated, topicName: topic.name } });
    } else {
      setAllAnswers(updated);
      setCurrent(c => c + 1);
      setSelected(null);
      setRevealed(false);
    }
  }

  function handleSkip() {
    const entry = {
      q: q.q,
      options: q.options,
      chosen: null,
      correct: q.answer,
      explanation: q.explanation,
      isCorrect: false,
      skipped: true,
    };
    const updated = [...allAnswers, entry];
    if (isLast) {
      nav("/results", { state: { answers: updated, topicName: topic.name } });
    } else {
      setAllAnswers(updated);
      setCurrent(c => c + 1);
      setSelected(null);
      setRevealed(false);
    }
  }

  function getOptClass(opt) {
    if (!revealed) return selected === opt ? styles.optSelected : styles.opt;
    if (opt === q.answer) return styles.optCorrect;
    if (opt === selected && opt !== q.answer) return styles.optWrong;
    return styles.optDim;
  }

  const pct = Math.round((current / topicQuestions.length) * 100);

  return (
    <div className={styles.wrap}>
      {/* Header */}
      <div className={styles.header}>
        <button className={styles.backBtn} onClick={() => nav("/dashboard")}>← Back</button>
        <div className={styles.counter}>{current + 1} / {topicQuestions.length}</div>
      </div>

      {/* Progress */}
      <div className={styles.progressBar}>
        <div className={styles.progressFill} style={{ width: `${pct}%` }} />
      </div>

      {/* Card */}
      <div className={styles.card}>
        <div className={styles.topicTag}>{topic.emoji} {topic.name}</div>
        <p className={styles.qText}>{q.q}</p>

        <div className={styles.options}>
          {q.options.map((opt, i) => (
            <button
              key={opt}
              className={getOptClass(opt)}
              onClick={() => handleSelect(opt)}
              disabled={revealed}
            >
              <span className={styles.optLabel}>{LABELS[i]}</span>
              <span className={styles.optText}>{opt}</span>
              {revealed && opt === q.answer && <span className={styles.tick}>✓</span>}
              {revealed && opt === selected && opt !== q.answer && <span className={styles.cross}>✗</span>}
            </button>
          ))}
        </div>

        {/* Explanation */}
        {revealed && (
          <div className={selected === q.answer ? styles.expCorrect : styles.expWrong}>
            <div className={styles.expTitle}>
              {selected === q.answer ? "✅ Correct!" : `❌ Correct answer: ${q.answer}`}
            </div>
            <p className={styles.expText}>{q.explanation}</p>
          </div>
        )}
      </div>

      {/* Nav */}
      <div className={styles.nav}>
        {!revealed
          ? <button className={styles.skipBtn} onClick={handleSkip}>Skip</button>
          : <button className={styles.nextBtn} onClick={handleNext}>
              {isLast ? "See Results →" : "Next →"}
            </button>
        }
      </div>
    </div>
  );
}
