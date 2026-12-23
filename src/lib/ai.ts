import "server-only";

import Anthropic from "@anthropic-ai/sdk";

// Claude powers two optional features: grading in the Lab and the Translator. Both are off
// unless the server has credentials; the learner's text is then sent to Anthropic's API.

export const AI_MODEL = "claude-opus-5-5";

/**
 * True when the server is configured to use Claude: an API key is set, or LISAN_AI="on" says to
 * use whatever credentials the SDK finds (such as an `ant auth login` profile). LISAN_AI="off"
 * always wins. LISAN_AI_GRADING, the setting's earlier name, still works.
 */
export function aiEnabled(): boolean {
  const flag = process.env.LISAN_AI ?? process.env.LISAN_AI_GRADING;
  if (flag === "off") return false;
  return flag === "on" || Boolean(process.env.ANTHROPIC_API_KEY);
}

let client: Anthropic | null = null;
/** One retry: a learner is waiting. Each call sets its own timeout. */
export function getAiClient(): Anthropic {
  client ??= new Anthropic({ maxRetries: 1, timeout: 60_000 });
  return client;
}

/** Logs a failed call without the learner's text. */
export function logAiError(feature: string, error: unknown) {
  if (error instanceof Anthropic.AuthenticationError) {
    console.error(`[${feature}] The Anthropic credentials were rejected.`);
  } else if (error instanceof Anthropic.RateLimitError) {
    console.warn(`[${feature}] Rate limited by the Anthropic API.`);
  } else if (error instanceof Anthropic.APIError) {
    console.error(`[${feature}] API error ${error.status}: ${error.message}`);
  } else {
    console.error(`[${feature}] Request failed:`, error);
  }
}
