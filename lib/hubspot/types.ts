/**
 * lib/hubspot/types.ts
 * What:    The shapes of HubSpot CRM objects this app reads and writes.
 * Phase:   1
 * TS:      - `interface` vs `type` (both describe object shapes; like a TypedDict)
 *          - Optional (`?`) vs nullable (`| null`) fields
 * Docs:    https://developers.hubspot.com/docs/api-reference/crm-contacts-v3/guide
 *
 * TODO (Phase 1): look at real API responses after seeding, then add the fields you need
 * (HubSpot returns most data under `properties`, and values are usually strings).
 */

export interface Contact {
  id: string;
  // TODO (Phase 1): email, firstname, lastname, company, lifecyclestage, createdate...
}

export interface Company {
  id: string;
  // TODO (Phase 1): name, domain, industry...
}

export interface Deal {
  id: string;
  // TODO (Phase 1): dealname, amount, dealstage, closedate...
}

export interface Note {
  id: string;
  // TODO (Phase 1): body, timestamp...
}

export interface Task {
  id: string;
  // TODO (Phase 1): subject, body, status, priority, dueDate...
}

/** Input for creating a task (no id yet: HubSpot assigns it). */
export interface NewTask {
  contactId: string;
  subject: string;
  // TODO (Phase 5): body, dueDate, priority...
}

/** A contact plus everything associated with it, used by summarize_customer. */
export interface ContactBundle {
  contact: Contact;
  companies: Company[];
  deals: Deal[];
  notes: Note[];
  tasks: Task[];
}

/** Errors the HubSpot client can return (see lib/result.ts). */
export interface HubSpotError {
  // TODO (Phase 3): consider a union of kinds: "unauthorized" | "not_found" | "rate_limited" | "unknown"
  kind: string;
  message: string;
}
