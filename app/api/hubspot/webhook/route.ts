/**
 * app/api/hubspot/webhook/route.ts
 * What:    POST from HubSpot when a contact is created. Verify the signature, return 200 fast,
 *          then in after(): fetch contact -> summarizeNewContact -> postMessage to Slack.
 * Phase:   7
 * TS:      - Validating an array payload with Zod (`z.array(...)`)
 *          - Fire-and-forget work with `after()` (runs after the response is sent)
 * Docs:    https://nextjs.org/docs/app/api-reference/functions/after
 *          https://developers.hubspot.com/docs/api-reference/webhooks-webhooks-v3/guide
 */

export async function POST(_request: Request): Promise<Response> {
  throw new Error("TODO (Phase 7): read raw body, verifyHubSpotSignature, after(...), return 200");
}
