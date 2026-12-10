/**
 * lib/approvals/types.ts
 * What:    Types for a proposed write waiting for a human to click Approve in Slack.
 * Phase:   6
 * TS:      - String literal union types (like Python's Literal["pending", ...])
 *          - Exhaustive `switch` checks with `never`
 * Docs:    https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#literal-types
 */
import type { NewTask } from "@/lib/hubspot/types";

export type PendingActionStatus = "pending" | "approved" | "rejected" | "executed" | "expired";

export interface PendingAction {
  id: string;
  status: PendingActionStatus;
  /** The write we would perform if approved. */
  task: NewTask;
  /** ISO timestamps. */
  createdAt: string;
  expiresAt: string;
  // TODO (Phase 6): who approved/rejected, Slack message ts, HubSpot task id once executed...
}

export interface ApprovalError {
  // TODO (Phase 6): e.g. "not_found" | "already_decided" | "expired" | "storage_failed"
  kind: string;
  message: string;
}
