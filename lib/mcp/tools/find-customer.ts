/**
 * lib/mcp/tools/find-customer.ts
 * What:    MCP tool `find_customer`: search HubSpot contacts and return a short list. Read-only.
 * Phase:   3
 * TS:      - Zod schemas as the single source of truth (`z.infer` gives you the TS type)
 *          - Typing the return value with the SDK's `CallToolResult`
 * Docs:    https://github.com/vercel/mcp-handler  ·  https://zod.dev/api
 */
import { z } from "zod";
import type { CallToolResult } from "@modelcontextprotocol/server";

export const findCustomerName = "find_customer";

// TODO (Phase 3): write a description Claude can use to pick this tool (the eval tests this!).
export const findCustomerDescription = "TODO";

// TODO (Phase 3): add fields, e.g. query: z.string().min(1).describe("..."), limit: ...
export const findCustomerInputSchema = z.object({});

export type FindCustomerInput = z.infer<typeof findCustomerInputSchema>;

export async function findCustomerHandler(_input: FindCustomerInput): Promise<CallToolResult> {
  throw new Error("TODO (Phase 3): call searchContacts, map the Result to tool content");
}
