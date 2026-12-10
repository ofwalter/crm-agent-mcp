/**
 * app/api/slack/actions/route.ts
 * What:    Slack interactivity endpoint (button clicks). Verify the signature, then:
 *          Approve -> approveOnce -> createTask in HubSpot (THE ONLY PLACE WRITES HAPPEN).
 *          Reject  -> reject. Then update the Slack message.
 * Phase:   6
 * TS:      - Parsing `application/x-www-form-urlencoded` (`payload` is a JSON string inside)
 *          - Exhaustive `switch` on the action id
 * Docs:    https://docs.slack.dev/interactivity/handling-user-interaction
 */

export async function POST(_request: Request): Promise<Response> {
  throw new Error("TODO (Phase 6): verifySlackSignature, parse payload with Zod, approve/reject");
}
