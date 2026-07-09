// ============================================================
// LLM Provider Interface — swappable backend for resume generation
// ============================================================

import { GeneratedResume } from "@/lib/types";

export interface LLMProvider {
  /**
   * Generate a fictional, ATS-optimized resume based on the user's
   * generic resume and a target job description.
   */
  generateResume(
    resume: string,
    jobDescription: string,
    targetLength: "1" | "2"
  ): Promise<GeneratedResume>;
}

export type ProviderName = "openai" | "claude";
