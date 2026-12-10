/**
 * app/api/health/route.ts
 * What:    Liveness check. GET /api/health -> { ok: true, time: "<ISO timestamp>" }
 * Phase:   0 (implemented)
 * TS:      - Route Handlers export functions named after HTTP methods
 *          - `Response.json()` from the Web Fetch API
 * Docs:    https://nextjs.org/docs/app/api-reference/file-conventions/route
 */
export async function GET(): Promise<Response> {
  return Response.json({ ok: true, time: new Date().toISOString() });
}
