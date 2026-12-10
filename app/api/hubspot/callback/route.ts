/**
 * app/api/hubspot/callback/route.ts
 * What:    GET /api/hubspot/callback?code=...&state=... -> exchange the code for tokens.
 * Phase:   2
 * TS:      - `new URL(request.url).searchParams.get()` returns `string | null`: narrow it
 *          - Turning a `Result` into an HTTP response
 * Docs:    https://developers.hubspot.com/docs/apps/developer-platform/build-apps/authentication/oauth/oauth-quickstart-guide
 */
export async function GET(_request: Request): Promise<Response> {
  throw new Error("TODO (Phase 2): validate state, call exchangeCode(code), return a success page");
}
