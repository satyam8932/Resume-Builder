// ============================================================
// POST /api/generate — Generate a fictional ATS-optimized resume
// ============================================================

import { NextRequest, NextResponse } from "next/server";
import { getLLMProvider } from "@/lib/llm";
import { GenerateRequest, GenerateResponse } from "@/lib/types";

// Simple in-memory budget tracker (resets on server restart)
// For MVP: tracks approximate cost to stay within $5 budget
let totalTokensUsed = 0;
const MAX_TOKENS_BUDGET = 2_000_000; // ~$5 at GPT-4o rates (input+output averaged)

export async function POST(request: NextRequest): Promise<NextResponse<GenerateResponse>> {
  try {
    // Budget guard
    if (totalTokensUsed >= MAX_TOKENS_BUDGET) {
      return NextResponse.json(
        {
          success: false,
          error: "API budget limit reached. Please restart the server to reset.",
        },
        { status: 429 }
      );
    }

    const body = (await request.json()) as GenerateRequest;

    // Validate input
    if (!body.resume || !body.resume.trim()) {
      return NextResponse.json(
        { success: false, error: "Resume content is required" },
        { status: 400 }
      );
    }

    if (!body.jobDescription || !body.jobDescription.trim()) {
      return NextResponse.json(
        { success: false, error: "Job description is required" },
        { status: 400 }
      );
    }

    // Cap input length to prevent abuse (and keep costs reasonable)
    if (body.resume.length > 15000) {
      return NextResponse.json(
        { success: false, error: "Resume is too long (max 15,000 characters)" },
        { status: 400 }
      );
    }

    if (body.jobDescription.length > 15000) {
      return NextResponse.json(
        {
          success: false,
          error: "Job description is too long (max 15,000 characters)",
        },
        { status: 400 }
      );
    }

    const provider = getLLMProvider();
    const generatedResume = await provider.generateResume(
      body.resume.trim(),
      body.jobDescription.trim(),
      body.targetLength || "1"
    );

    // Rough token tracking (estimate based on input/output length)
    const estimatedTokens = Math.ceil(
      (body.resume.length + body.jobDescription.length + JSON.stringify(generatedResume).length) / 4
    );
    totalTokensUsed += estimatedTokens;
    console.log(
      `[Budget] Estimated tokens this request: ${estimatedTokens}, Total: ${totalTokensUsed}/${MAX_TOKENS_BUDGET}`
    );

    return NextResponse.json({ success: true, data: generatedResume });
  } catch (error) {
    console.error("[Generate API Error]", error);

    const message =
      error instanceof Error ? error.message : "An unexpected error occurred";

    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
