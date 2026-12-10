/**
 * app/api/health/route.ts
 * What:    Liveness check. GET /api/health -> { ok: true, time: "<ISO timestamp>" }
 * Phase:   0 (implemented)
 * TS:      - Route Handlers export functions named after HTTP methods
 *          - `Response.json()` from the Web Fetch API
 * Docs:    https://nextjs.org/docs/app/api-reference/file-conventions/route
 *          https://nextjs.org/docs/app/api-reference/functions/connection
 */
import { connection } from "next/server";

export async function GET(): Promise<Response> {
  // Cache Components is on (next.config.ts), so without this Next would prerender
  // the response at build time and `time` would never change. connection() marks it dynamic.
  await connection();
  return Response.json({ ok: true, time: new Date().toISOString() });
}
