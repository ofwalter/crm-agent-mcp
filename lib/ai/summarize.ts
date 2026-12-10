/**
 * lib/ai/summarize.ts
 * What:    Ask Claude for a short summary of a newly created contact, for the Slack post.
 * Phase:   7
 * TS:      - Using an SDK's exported types (Anthropic.Messages.Message, content block unions)
 *          - Narrowing a union array element (`block.type === "text"`)
 * Docs:    https://platform.claude.com/docs/en/api/sdks/typescript
 */
import type { Result } from "@/lib/result";
import type { Contact } from "@/lib/hubspot/types";

export interface SummarizeError {
  kind: string;
  message: string;
}

export async function summarizeNewContact(
  _contact: Contact,
): Promise<Result<string, SummarizeError>> {
  throw new Error("TODO (Phase 7): call client.messages.create and pull out the text block");
}
