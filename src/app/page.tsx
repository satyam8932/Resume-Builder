"use client";

import { useState } from "react";
import ResumeForm from "@/components/ResumeForm";
import LoadingState from "@/components/LoadingState";
import ATSScoreCard from "@/components/ATSScoreCard";
import ResumePreview from "@/components/ResumePreview";
import { GeneratedResume } from "@/lib/types";
import styles from "./page.module.css";

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<GeneratedResume | null>(null);

  const handleGenerate = async (resume: string, jobDescription: string, targetLength: "1" | "2") => {
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resume, jobDescription, targetLength }),
      });

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.error || "Generation failed");
      }

      setResult(data.data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "An unexpected error occurred"
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleReset = () => {
    setResult(null);
    setError(null);
  };

  return (
    <main className={styles.main}>
      <div className="container">
        {/* Hero Header */}
        {!result && (
          <header className={styles.hero}>
            <div className={styles.badge}>
              <span className="badge badge-accent">
                ✨ AI Powered
              </span>
            </div>
            <h1>Resume Generator</h1>
            <p className={styles.heroSubtitle}>
              See what a perfectly ATS-optimized resume looks like for any role.
              Paste your resume and a job description — we&apos;ll generate an
              ATS-optimized resume that shows how an ideal candidate&apos;s resume
              could be structured.
            </p>
          </header>
        )}

        {/* Error State */}
        {error && (
          <div className={styles.errorCard}>
            <p>❌ {error}</p>
            <button
              onClick={() => setError(null)}
              className="btn btn-secondary"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Input Form */}
        {!result && !isLoading && (
          <ResumeForm onSubmit={handleGenerate} isLoading={isLoading} />
        )}

        {/* Loading State */}
        {isLoading && <LoadingState />}

        {/* Results */}
        {result && (
          <div className={`${styles.results} no-print`}>
            {/* Action Bar */}
            <div className={styles.actionBar}>
              <button onClick={handleReset} className="btn btn-secondary">
                ← Generate Another
              </button>
              <button onClick={handlePrint} className="btn btn-primary">
                📄 Download as PDF
              </button>
            </div>

            {/* ATS Score */}
            <ATSScoreCard score={result.atsScore} />

            {/* Resume Preview */}
            <div className={styles.previewSection}>
              <h2 className={styles.previewTitle}>Generated Resume</h2>
              <ResumePreview resume={result} />
            </div>
          </div>
        )}

        {/* Print-only resume (shown when printing) */}
        {result && (
          <div className={styles.printOnly}>
            <ResumePreview resume={result} />
          </div>
        )}

        {/* Footer */}
        {!result && (
          <footer className={styles.footer}>
            <p>
              ⚠️ This tool generates <strong>optimized resumes</strong> to
              help you match job descriptions perfectly.
            </p>
          </footer>
        )}
      </div>
    </main>
  );
}
