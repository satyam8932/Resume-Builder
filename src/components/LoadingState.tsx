"use client";

import styles from "./LoadingState.module.css";

const STEPS = [
  "Analyzing job description keywords...",
  "Mapping role requirements...",
  "Crafting professional experience...",
  "Generating certifications & projects...",
  "Optimizing for ATS compatibility...",
  "Building your optimized resume...",
];

export default function LoadingState() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.spinnerWrapper}>
          <div className="loading-spinner" />
        </div>
        <h2 className={styles.title}>Generating Your Optimized Resume</h2>
        <p className={styles.subtitle}>
          Our AI is crafting a perfectly tailored, ATS-optimized resume...
        </p>
        <div className={styles.steps}>
          {STEPS.map((step, i) => (
            <div
              key={i}
              className={styles.step}
              style={{ animationDelay: `${i * 2.5}s` }}
            >
              <span className={styles.stepDot} />
              <span>{step}</span>
            </div>
          ))}
        </div>
        <p className={styles.eta}>This usually takes 15–30 seconds</p>
      </div>
    </div>
  );
}
