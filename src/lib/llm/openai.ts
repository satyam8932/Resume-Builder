// ============================================================
// OpenAI LLM Provider — GPT-4o implementation
// ============================================================

import OpenAI from "openai";
import { LLMProvider } from "./types";
import { GeneratedResume } from "@/lib/types";
import {
  RESUME_GENERATION_SYSTEM_PROMPT,
  buildResumeGenerationPrompt,
} from "@/lib/prompts/resume-generator";

const MODEL = "gpt-4o";

export class OpenAIProvider implements LLMProvider {
  private client: OpenAI;

  constructor() {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      throw new Error("OPENAI_API_KEY environment variable is not set");
    }
    this.client = new OpenAI({ apiKey });
  }

  async generateResume(
    resume: string,
    jobDescription: string,
    targetLength: "1" | "2"
  ): Promise<GeneratedResume> {
    const userPrompt = buildResumeGenerationPrompt(resume, jobDescription, targetLength);

    const response = await this.client.chat.completions.create({
      model: MODEL,
      messages: [
        { role: "system", content: RESUME_GENERATION_SYSTEM_PROMPT },
        { role: "user", content: userPrompt },
      ],
      response_format: { type: "json_object" },
      temperature: 0.7,
      max_tokens: 4096,
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      throw new Error("No response from OpenAI");
    }

    // Track token usage for budget awareness
    const usage = response.usage;
    if (usage) {
      console.log(
        `[OpenAI] Tokens used — prompt: ${usage.prompt_tokens}, completion: ${usage.completion_tokens}, total: ${usage.total_tokens}`
      );
    }

    try {
      const parsed = JSON.parse(content) as GeneratedResume;
      return parsed;
    } catch {
      throw new Error("Failed to parse OpenAI response as JSON");
    }
  }
}
