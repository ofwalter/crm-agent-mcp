/**
 * lib/approvals/pending-actions.ts
 * What:    Store and move PendingActions through their lifecycle in Redis.
 *          approveOnce must be idempotent: a double-click in Slack must not create two tasks.
 * Phase:   6
 * TS:      - Modelling state transitions with literal unions
 *          - Returning `Result` instead of throwing
 * Docs:    https://upstash.com/docs/redis/sdks/ts/commands/string/set  (NX / EX options)
 */
import type { Result } from "@/lib/result";
import type { NewTask } from "@/lib/hubspot/types";
import type { ApprovalError, PendingAction } from "@/lib/approvals/types";

/** Save a new proposal with status "pending" and a TTL. */
export async function createPending(_task: NewTask): Promise<Result<PendingAction, ApprovalError>> {
  throw new Error("TODO (Phase 6): generate an id, save to Redis with an expiry");
}

/** Move pending -> approved exactly once. A second call must return an error, not approve again. */
export async function approveOnce(_id: string): Promise<Result<PendingAction, ApprovalError>> {
  throw new Error("TODO (Phase 6): atomic status check-and-set");
}

/** Move pending -> rejected. */
export async function reject(_id: string): Promise<Result<PendingAction, ApprovalError>> {
  throw new Error("TODO (Phase 6): set status to rejected if still pending");
}

/** Move pending -> expired (called when a stale action is clicked). */
export async function expire(_id: string): Promise<Result<PendingAction, ApprovalError>> {
  throw new Error("TODO (Phase 6): set status to expired if still pending");
}
