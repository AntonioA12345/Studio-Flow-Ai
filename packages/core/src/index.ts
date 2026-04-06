import type { GenerationRequest, GenerationResult } from "@studioflow/types";

const MAX_PROMPT_LENGTH = 1500;

export function validateGenerationRequest(request: GenerationRequest): string[] {
  const errors: string[] = [];

  if (!request.prompt.trim()) {
    errors.push("Prompt is required.");
  }

  if (request.prompt.length > MAX_PROMPT_LENGTH) {
    errors.push(`Prompt exceeds ${MAX_PROMPT_LENGTH} characters.`);
  }

  if (!request.brandTokens.primaryColor || !request.brandTokens.accentColor) {
    errors.push("Brand colors are required for consistent outputs.");
  }

  return errors;
}

export function createGenerationSeed(request: GenerationRequest): string {
  return [
    request.sectionCategory,
    request.targetFramework,
    request.brandTokens.primaryColor,
    request.prompt.trim().slice(0, 64)
  ].join("|");
}

export function createResultEnvelope(request: GenerationRequest): GenerationResult {
  const createdAt = new Date().toISOString();

  return {
    id: crypto.randomUUID(),
    createdAt,
    request,
    layout: [],
    notes: [
      "Initial generation envelope created.",
      "Replace layout with model-generated section tree."
    ]
  };
}
