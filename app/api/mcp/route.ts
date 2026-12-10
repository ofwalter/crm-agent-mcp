/**
 * app/api/mcp/route.ts
 * What:    The MCP endpoint Claude connects to. Registers the 3 read-only tools.
 *          Later: wrap the handler in withMcpAuth to require MCP_BEARER_TOKEN.
 * Phase:   3
 * TS:      - Passing a callback typed by a library (`(server: McpServer) => void`)
 *          - Re-exporting one value under two names (`export { handler as GET, handler as POST }`)
 * Docs:    https://github.com/vercel/mcp-handler#quick-start-nextjs
 */
import { createMcpHandler } from "mcp-handler";
import { connection } from "next/server";
import type { McpServer } from "@modelcontextprotocol/server";

/**
 * Register find_customer, summarize_customer, and create_follow_up_task with
 * server.registerTool(name, { title, description, inputSchema }, handler).
 */
export function registerTools(_server: McpServer): void {
  throw new Error("TODO (Phase 3): call _server.registerTool for each tool in lib/mcp/tools");
}

const mcpHandler = createMcpHandler(registerTools);

// TODO (Phase 3): protect with withMcpAuth(mcpHandler, verifyToken, { required: true })
async function handler(request: Request): Promise<Response> {
  // Opt out of build-time prerendering (Cache Components); MCP requests are always dynamic.
  await connection();
  return mcpHandler(request);
}

export { handler as GET, handler as POST };
