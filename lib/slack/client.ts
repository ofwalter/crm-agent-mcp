/**
 * lib/slack/client.ts
 * What:    Post messages to Slack with the Web API (chat.postMessage via fetch),
 *          including the approval message with Approve / Reject buttons.
 * Phase:   6 (postApprovalRequest), 7 (postMessage for webhook summaries)
 * TS:      - Typing JSON payloads you send (Block Kit blocks)
 *          - Checking `ok: false` responses even when HTTP status is 200
 * Docs:    https://docs.slack.dev/reference/methods/chat.postMessage
 *          https://docs.slack.dev/block-kit/
 */
import type { Result } from "@/lib/result";
import type { PendingAction } from "@/lib/approvals/types";

export interface SlackError {
  kind: string;
  message: string;
}

export interface SlackPostResult {
  /** Message timestamp: Slack's id for the message. */
  ts: string;
  channel: string;
}

export interface PostMessageInput {
  channel: string;
  text: string;
  /** Block Kit blocks. Typed loosely for now. TODO (Phase 6): tighten this type. */
  blocks?: unknown[];
}

export async function postMessage(
  _input: PostMessageInput,
): Promise<Result<SlackPostResult, SlackError>> {
  throw new Error("TODO (Phase 7): POST https://slack.com/api/chat.postMessage");
}

/** Post the proposal with Approve / Reject buttons whose `value` is the PendingAction id. */
export async function postApprovalRequest(
  _action: PendingAction,
): Promise<Result<SlackPostResult, SlackError>> {
  throw new Error("TODO (Phase 6): build blocks with two buttons and call postMessage");
}
