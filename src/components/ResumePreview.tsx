"use client";

import { GeneratedResume } from "@/lib/types";
import styles from "./ResumePreview.module.css";

interface ResumePreviewProps {
  resume: GeneratedResume;
}

export default function ResumePreview({ resume }: ResumePreviewProps) {
  return (
    <div className={styles.resume} id="resume-preview">
      {/* Header */}
      <header className={styles.header}>
        <h1 className={styles.name}>{resume.fullName}</h1>
        <div className={styles.contact}>
          {resume.email && <span>{resume.email}</span>}
          {resume.phone && <span>{resume.phone}</span>}
          {resume.location && <span>{resume.location}</span>}
          {resume.linkedIn && <span>{resume.linkedIn}</span>}
        </div>
      </header>

      {/* Professional Summary */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Professional Summary</h2>
        <p className={styles.summary}>{resume.professionalSummary}</p>
      </section>

      {/* Experience */}
      {resume.experience && resume.experience.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Professional Experience</h2>
          {resume.experience.map((exp, i) => (
            <div key={i} className={styles.entry}>
              <div className={styles.entryHeader}>
                <div>
                  <h3 className={styles.entryTitle}>{exp.title}</h3>
                  <p className={styles.entrySubtitle}>
                    {exp.company} — {exp.location}
                  </p>
                </div>
                <span className={styles.entryDate}>
                  {exp.startDate} – {exp.endDate}
                </span>
              </div>
              <ul className={styles.bullets}>
                {exp.bullets.map((bullet, j) => (
                  <li key={j}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      )}

      {/* Projects */}
      {resume.projects && resume.projects.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Projects</h2>
          {resume.projects.map((proj, i) => (
            <div key={i} className={styles.entry}>
              <div className={styles.entryHeader}>
                <div>
                  <h3 className={styles.entryTitle}>{proj.name}</h3>
                  <p className={styles.entrySubtitle}>{proj.description}</p>
                </div>
              </div>
              <div className={styles.techTags}>
                {proj.technologies.map((tech, j) => (
                  <span key={j} className={styles.techTag}>
                    {tech}
                  </span>
                ))}
              </div>
              <ul className={styles.bullets}>
                {proj.bullets.map((bullet, j) => (
                  <li key={j}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      )}

      {/* Skills */}
      {resume.skills && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Skills</h2>
          <div className={styles.skillsGrid}>
            {resume.skills.technical && resume.skills.technical.length > 0 && (
              <div>
                <h3 className={styles.skillCategory}>Technical Skills</h3>
                <p className={styles.skillList}>
                  {resume.skills.technical.join(" • ")}
                </p>
              </div>
            )}
            {resume.skills.soft && resume.skills.soft.length > 0 && (
              <div>
                <h3 className={styles.skillCategory}>Soft Skills</h3>
                <p className={styles.skillList}>
                  {resume.skills.soft.join(" • ")}
                </p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Certifications */}
      {resume.certifications && resume.certifications.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Certifications</h2>
          <div className={styles.certGrid}>
            {resume.certifications.map((cert, i) => (
              <div key={i} className={styles.certItem}>
                <span className={styles.certName}>{cert.name}</span>
                <span className={styles.certMeta}>
                  {cert.issuer} — {cert.year}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Achievements */}
      {resume.achievements && resume.achievements.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Achievements</h2>
          <ul className={styles.bullets}>
            {resume.achievements.map((ach, i) => (
              <li key={i}>{ach}</li>
            ))}
          </ul>
        </section>
      )}

      {/* Education */}
      {resume.education && resume.education.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Education</h2>
          {resume.education.map((edu, i) => (
            <div key={i} className={styles.entry}>
              <div className={styles.entryHeader}>
                <div>
                  <h3 className={styles.entryTitle}>{edu.degree}</h3>
                  <p className={styles.entrySubtitle}>
                    {edu.institution} — {edu.location}
                  </p>
                </div>
                <span className={styles.entryDate}>
                  {edu.year}
                  {edu.gpa && ` • GPA: ${edu.gpa}`}
                </span>
              </div>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
