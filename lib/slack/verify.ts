/**
 * lib/slack/verify.ts
 * What:    Verify that a request really came from Slack (v0 signature, HMAC-SHA256 with the signing secret).
 * Phase:   6
 * TS:      - Node's `crypto` (createHmac, timingSafeEqual)
 *          - `string | null` inputs from `request.headers.get()`
 * Docs:    https://docs.slack.dev/authentication/verifying-requests-from-slack
 */

export interface SlackSignatureInput {
  signingSecret: string;
  /** X-Slack-Request-Timestamp header. */
  timestamp: string | null;
  /** X-Slack-Signature header, e.g. "v0=abc123...". */
  signature: string | null;
  /** Raw request body text (read it BEFORE parsing the form data). */
  rawBody: string;
  /** Injected for tests; defaults to Date.now() / 1000. */
  nowSeconds?: number;
}

/** True only if the signature matches and the timestamp is less than 5 minutes old. */
export function verifySlackSignature(_input: SlackSignatureInput): boolean {
  throw new Error("TODO (Phase 6): compute v0=HMAC(`v0:${ts}:${body}`) and compare safely");
}
