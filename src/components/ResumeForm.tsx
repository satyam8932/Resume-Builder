"use client";

import { useState } from "react";
import styles from "./ResumeForm.module.css";

interface ResumeFormProps {
  onSubmit: (resume: string, jobDescription: string, targetLength: "1" | "2") => void;
  isLoading: boolean;
}

const MAX_CHARS = 15000;

export default function ResumeForm({ onSubmit, isLoading }: ResumeFormProps) {
  const [resume, setResume] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [targetLength, setTargetLength] = useState<"1" | "2">("1");

  const canSubmit =
    resume.trim().length > 50 &&
    jobDescription.trim().length > 50 &&
    !isLoading;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (canSubmit) {
      onSubmit(resume, jobDescription, targetLength);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <div className={styles.grid}>
        {/* Resume Input */}
        <div className={`glass-card ${styles.inputCard}`}>
          <div className="textarea-wrapper">
            <label htmlFor="resume-input">
              📄 Your Resume
              <span className="sublabel"> — Paste your current resume content</span>
            </label>
            <textarea
              id="resume-input"
              value={resume}
              onChange={(e) =>
                setResume(e.target.value.slice(0, MAX_CHARS))
              }
              placeholder={`Paste your resume here...\n\nExample:\nJohn Doe\nSoftware Engineer\n\nExperience:\n- Built web applications using React\n- Worked with databases and APIs\n\nEducation:\nB.S. Computer Science, State University, 2020\n\nSkills: JavaScript, Python, SQL`}
              disabled={isLoading}
            />
            <span className="char-count">
              {resume.length.toLocaleString()} / {MAX_CHARS.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Job Description Input */}
        <div className={`glass-card ${styles.inputCard}`}>
          <div className="textarea-wrapper">
            <label htmlFor="jd-input">
              🎯 Target Job Description
              <span className="sublabel"> — Paste the full job posting</span>
            </label>
            <textarea
              id="jd-input"
              value={jobDescription}
              onChange={(e) =>
                setJobDescription(e.target.value.slice(0, MAX_CHARS))
              }
              placeholder={`Paste the job description here...\n\nExample:\nSenior Software Engineer — Acme Corp\n\nWe're looking for an experienced engineer to lead our platform team...\n\nRequirements:\n- 5+ years of experience with React, Node.js\n- Experience with AWS, Docker, Kubernetes\n- Strong understanding of system design\n...`}
              disabled={isLoading}
            />
            <span className="char-count">
              {jobDescription.length.toLocaleString()} /{" "}
              {MAX_CHARS.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* Target Length Toggle */}
      <div className={styles.lengthToggleWrapper}>
        <span className={styles.toggleLabel}>Target Resume Length:</span>
        <div className={styles.toggleGroup}>
          <label className={`${styles.toggleOption} ${targetLength === "1" ? styles.active : ""}`}>
            <input
              type="radio"
              name="targetLength"
              value="1"
              checked={targetLength === "1"}
              onChange={() => setTargetLength("1")}
              disabled={isLoading}
              className="sr-only"
            />
            1 Page (Concise)
          </label>
          <label className={`${styles.toggleOption} ${targetLength === "2" ? styles.active : ""}`}>
            <input
              type="radio"
              name="targetLength"
              value="2"
              checked={targetLength === "2"}
              onChange={() => setTargetLength("2")}
              disabled={isLoading}
              className="sr-only"
            />
            2 Pages (Detailed)
          </label>
        </div>
      </div>

      {/* Submit Button */}
      <div className={styles.submitArea}>
        <button
          type="submit"
          className={`btn btn-primary ${styles.submitBtn}`}
          disabled={!canSubmit}
          id="generate-btn"
        >
          {isLoading ? (
            <>
              <span className="loading-spinner" style={{ width: 18, height: 18, borderWidth: 2 }} />
              Generating Optimized Resume...
            </>
          ) : (
            <>
              ✨ Generate Optimized Resume
            </>
          )}
        </button>
        {!canSubmit && !isLoading && (resume.length > 0 || jobDescription.length > 0) && (
          <p className={styles.hint}>
            Both fields need at least 50 characters
          </p>
        )}
      </div>
    </form>
  );
}
