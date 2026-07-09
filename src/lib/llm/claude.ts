// ============================================================
// Claude LLM Provider — Stub for future implementation
// ============================================================

import { LLMProvider } from "./types";
import { GeneratedResume } from "@/lib/types";

export class ClaudeProvider implements LLMProvider {
  async generateResume(
    _resume: string,
    _jobDescription: string,
    _targetLength: "1" | "2"
  ): Promise<GeneratedResume> {
    throw new Error(
      "Claude provider is not yet implemented. Set LLM_PROVIDER=openai in your .env.local"
    );
  }
}
