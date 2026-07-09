"use client";

import { ATSScore } from "@/lib/types";
import styles from "./ATSScoreCard.module.css";

interface ATSScoreCardProps {
  score: ATSScore;
}

function getScoreColor(score: number): string {
  if (score >= 90) return "var(--score-excellent)";
  if (score >= 70) return "var(--score-good)";
  return "var(--score-poor)";
}

function ScoreDisplay({ value }: { value: number }) {
  const color = getScoreColor(value);

  return (
    <div className={styles.scoreDisplay}>
      <span className={styles.scoreNumber} style={{ color }}>
        {value}
        <span className={styles.scoreMax}>/100</span>
      </span>
      <span className={styles.scoreLabel}>ATS Score</span>
    </div>
  );
}

function ScoreBar({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  const color = getScoreColor(value);
  return (
    <div className={styles.scoreBar}>
      <div className={styles.scoreBarHeader}>
        <span className={styles.scoreBarLabel}>{label}</span>
        <span className={styles.scoreBarValue} style={{ color }}>
          {value}%
        </span>
      </div>
      <div className={styles.scoreBarTrack}>
        <div
          className={styles.scoreBarFill}
          style={{
            width: `${value}%`,
            background: color,
          }}
        />
      </div>
    </div>
  );
}

const BREAKDOWN_LABELS: Record<string, string> = {
  keywordCoverage: "Keyword Coverage",
  skillsMatch: "Skills Match",
  technologyMatch: "Technology Match",
  actionVerbs: "Action Verbs",
  responsibilitiesMatch: "Responsibilities",
  industryTerminology: "Industry Terms",
  resumeStructure: "Resume Structure",
  sectionCompleteness: "Section Completeness",
  experienceRelevance: "Experience Relevance",
  overallCompatibility: "Overall Compatibility",
};

export default function ATSScoreCard({ score }: ATSScoreCardProps) {
  return (
    <div className={`glass-card ${styles.card}`}>
      <div className={styles.header}>
        <ScoreDisplay value={score.overall} />
        <div className={styles.headerInfo}>
          <h2>ATS Compatibility Score</h2>
          <p className={styles.subtitle}>
            {score.overall >= 90
              ? "🎯 Excellent — This resume is highly ATS-optimized"
              : score.overall >= 70
              ? "✅ Good — Strong ATS compatibility with room for improvement"
              : "⚠️ Needs improvement for better ATS compatibility"}
          </p>
          <div className={styles.keywordSummary}>
            <span className="badge badge-accent">
              {score.keywordAnalysis.matchedKeywords.length} /{" "}
              {score.keywordAnalysis.totalJDKeywords} Keywords Matched
            </span>
            <span className="badge badge-accent">
              {score.keywordAnalysis.coveragePercent}% Coverage
            </span>
          </div>
        </div>
      </div>

      {/* Score Breakdown */}
      <div className={styles.breakdown}>
        <h3>Score Breakdown</h3>
        <div className={styles.barsGrid}>
          {Object.entries(score.breakdown).map(([key, value]) => (
            <ScoreBar
              key={key}
              label={BREAKDOWN_LABELS[key] || key}
              value={value}
            />
          ))}
        </div>
      </div>

      {/* Matched Keywords */}
      <div className={styles.keywords}>
        <h3>Matched Keywords</h3>
        <div className={styles.keywordTags}>
          {score.keywordAnalysis.matchedKeywords.map((keyword, i) => (
            <span key={i} className="badge badge-accent">
              {keyword}
            </span>
          ))}
        </div>
      </div>

      {/* Suggestions */}
      {score.suggestions && score.suggestions.length > 0 && (
        <div className={styles.suggestions}>
          <h3>💡 Suggestions</h3>
          <ul>
            {score.suggestions.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
