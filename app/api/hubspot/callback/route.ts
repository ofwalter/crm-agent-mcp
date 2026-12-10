/**
 * app/api/hubspot/callback/route.ts
 * What:    GET /api/hubspot/callback?code=...&state=... -> exchange the code for tokens.
 * Phase:   2
 * TS:      - `new URL(request.url).searchParams.get()` returns `string | null`: narrow it
 *          - Turning a `Result` into an HTTP response
 * Docs:    https://developers.hubspot.com/docs/apps/developer-platform/build-apps/authentication/oauth/oauth-quickstart-guide
 */
import { connection } from "next/server";

export async function GET(_request: Request): Promise<Response> {
  // Keep this first line: with Cache Components on, Next would otherwise try to run this
  // handler at build time (prerender). connection() marks it as per-request.
  await connection();
  throw new Error("TODO (Phase 2): validate state, call exchangeCode(code), return a success page");
}
