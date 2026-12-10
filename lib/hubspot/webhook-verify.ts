/**
 * lib/hubspot/webhook-verify.ts
 * What:    Verify that a webhook request really came from HubSpot (signature v3, HMAC-SHA256).
 * Phase:   7
 * TS:      - Node's `crypto` module (createHmac, timingSafeEqual) and Buffer
 *          - Grouping many params into one typed options object
 * Docs:    https://developers.hubspot.com/docs/apps/legacy-apps/authentication/validating-requests
 */

export interface HubSpotSignatureInput {
  method: string;
  /** Full request URL, exactly as HubSpot called it. */
  url: string;
  /** Raw request body text (read it BEFORE parsing JSON). */
  rawBody: string;
  /** X-HubSpot-Request-Timestamp header. */
  timestamp: string | null;
  /** X-HubSpot-Signature-v3 header. */
  signature: string | null;
  clientSecret: string;
  /** Injected for tests; defaults to Date.now(). */
  nowMs?: number;
}

/** True only if the signature matches and the timestamp is less than 5 minutes old. */
export function verifyHubSpotSignature(_input: HubSpotSignatureInput): boolean {
  throw new Error("TODO (Phase 7): rebuild the signed string, HMAC it, compare in constant time");
}
