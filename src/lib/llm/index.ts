// ============================================================
// LLM Provider Factory
// ============================================================

import { LLMProvider, ProviderName } from "./types";
import { OpenAIProvider } from "./openai";
import { ClaudeProvider } from "./claude";

export function getLLMProvider(
  provider?: ProviderName
): LLMProvider {
  const name = provider || (process.env.LLM_PROVIDER as ProviderName) || "openai";

  switch (name) {
    case "openai":
      return new OpenAIProvider();
    case "claude":
      return new ClaudeProvider();
    default:
      throw new Error(`Unknown LLM provider: ${name}`);
  }
}
