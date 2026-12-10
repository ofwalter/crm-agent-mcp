/**
 * lib/mcp/tools/create-follow-up-task.ts
 * What:    MCP tool `create_follow_up_task`. Despite the name, it NEVER writes to HubSpot.
 *          It saves a PendingAction and posts an approval request to Slack, then tells
 *          Claude "proposed, waiting for approval". The write happens in app/api/slack/actions.
 * Phase:   5 (schema + description), 6 (createPending + postApprovalRequest)
 * TS:      - Zod refinements for dates (`z.iso.date()`)
 *          - Chaining Results (early return on `!result.ok`)
 * Docs:    https://zod.dev/api#iso-dates
 */
import { z } from "zod";
import type { CallToolResult } from "@modelcontextprotocol/server";

export const createFollowUpTaskName = "create_follow_up_task";

// TODO (Phase 5): make it clear to Claude that this PROPOSES a task for human approval.
export const createFollowUpTaskDescription = "TODO";

// TODO (Phase 5): e.g. contactId, subject, body, dueDate
export const createFollowUpTaskInputSchema = z.object({});

export type CreateFollowUpTaskInput = z.infer<typeof createFollowUpTaskInputSchema>;

export async function createFollowUpTaskHandler(
  _input: CreateFollowUpTaskInput,
): Promise<CallToolResult> {
  throw new Error("TODO (Phase 6): createPending -> postApprovalRequest -> return 'pending' text");
}
