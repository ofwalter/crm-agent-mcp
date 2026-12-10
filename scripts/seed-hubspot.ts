/**
 * scripts/seed-hubspot.ts
 * What:    Fill a free HubSpot account with 30-50 fake contacts and companies (plus a few
 *          deals/notes) so the tools have something to find. Run with `npm run seed`.
 * Phase:   1
 * TS:      - Top-level script structure: `async function main()` + `.catch()`
 *          - Typed arrays of objects and `Array.from({ length: n }, ...)`
 * Docs:    https://developers.hubspot.com/docs/api-reference/crm-contacts-v3/guide  (batch create)
 *
 * Note: for seeding, a HubSpot private app access token is the simplest auth.
 * Load it from .env.local (e.g. `node --env-file=.env.local`), never hard-code it.
 */

async function main(): Promise<void> {
  throw new Error("TODO (Phase 1): generate fake records and batch-create them in HubSpot");
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
