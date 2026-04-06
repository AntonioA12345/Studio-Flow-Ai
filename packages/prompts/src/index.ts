export const SYSTEM_PROMPT = `You are StudioFlow AI, an expert website section generator for premium marketing websites in Webflow.`;

export function buildGenerationPrompt(input: string): string {
  return [
    SYSTEM_PROMPT,
    "Output structured JSON with semantic section hierarchy and responsive notes.",
    `User request: ${input}`
  ].join("\n");
}
