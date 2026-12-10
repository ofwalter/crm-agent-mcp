/**
 * lib/mcp/tools/summarize-customer.ts
 * What:    MCP tool `summarize_customer`: fetch a contact bundle and return it as context
 *          for Claude to summarize. Read-only.
 * Phase:   5
 * TS:      - Mapping nested data with `.map()` / `.filter()` (like list comprehensions)
 *          - Handling `Result` errors as tool output (`isError: true`)
 * Docs:    https://modelcontextprotocol.io/specification/2025-06-18/server/tools
 */
import { z } from "zod";
import type { CallToolResult } from "@modelcontextprotocol/server";

export const summarizeCustomerName = "summarize_customer";

// TODO (Phase 5): write the description.
export const summarizeCustomerDescription = "TODO";

// TODO (Phase 5): e.g. contactId: z.string().describe("HubSpot contact id from find_customer")
export const summarizeCustomerInputSchema = z.object({});

export type SummarizeCustomerInput = z.infer<typeof summarizeCustomerInputSchema>;

export async function summarizeCustomerHandler(
  _input: SummarizeCustomerInput,
): Promise<CallToolResult> {
  throw new Error("TODO (Phase 5): call getContactBundle and format it for Claude");
}
