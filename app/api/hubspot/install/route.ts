/**
 * app/api/hubspot/install/route.ts
 * What:    GET /api/hubspot/install -> redirect the browser to HubSpot's OAuth consent screen.
 * Phase:   2
 * TS:      - `Response.redirect()` / `NextResponse.redirect()`
 *          - Typing route handler params (`request: Request`)
 * Docs:    https://nextjs.org/docs/app/api-reference/file-conventions/route
 */
import { connection } from "next/server";

export async function GET(_request: Request): Promise<Response> {
  // Keep this first line: with Cache Components on, Next would otherwise try to run this
  // handler at build time (prerender). connection() marks it as per-request.
  await connection();
  throw new Error("TODO (Phase 2): create + store a state value, redirect to buildInstallUrl()");
}
