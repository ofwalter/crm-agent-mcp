/**
 * lib/hubspot/client.ts
 * What:    Thin wrapper around the HubSpot CRM REST API (via fetch). Returns Result values.
 * Phase:   3 (searchContacts), 5 (getContactBundle), 6 (createTask)
 * TS:      - `async` functions and `Promise<T>` (like Python coroutines)
 *          - Parsing unknown JSON with Zod instead of trusting `as` casts
 * Docs:    https://developers.hubspot.com/docs/api-reference/search/guide
 *          https://developers.hubspot.com/docs/api-reference/crm-associations-v4/guide
 */
import type { Result } from "@/lib/result";
import type { Contact, ContactBundle, HubSpotError, NewTask, Task } from "@/lib/hubspot/types";

/** Search contacts by name, email, or company. Read-only. */
export async function searchContacts(
  _query: string,
  _limit = 5,
): Promise<Result<Contact[], HubSpotError>> {
  throw new Error("TODO (Phase 3): POST /crm/v3/objects/contacts/search and parse the response");
}

/** Fetch a contact with its associated companies, deals, notes, and tasks. Read-only. */
export async function getContactBundle(
  _contactId: string,
): Promise<Result<ContactBundle, HubSpotError>> {
  throw new Error("TODO (Phase 5): fetch the contact, then its associations");
}

/**
 * Create a task in HubSpot. THE ONLY WRITE in the app.
 * Must only be called from app/api/slack/actions after a human approves.
 */
export async function createTask(_input: NewTask): Promise<Result<Task, HubSpotError>> {
  throw new Error("TODO (Phase 6): POST /crm/v3/objects/tasks with an association to the contact");
}
