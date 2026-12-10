/**
 * scripts/seed-hubspot.ts
 * What:    Fill a free HubSpot account with fake companies, contacts, deals and notes
 *          so the tools have something to find. Run once with `npm run seed`.
 * Phase:   1
 * TS:      - Top-level script structure: `async function main()` + `.catch()`
 *          - Typed arrays of objects and `Array.from({ length: n }, ...)`
 * Docs:    https://developers.hubspot.com/docs/api-reference/crm-contacts-v3/guide  (batch create)
 *
 * Auth: a HubSpot private app token in .env.local as HUBSPOT_PRIVATE_APP_TOKEN.
 */
import { z } from "zod";

const BASE_URL = "https://api.hubapi.com/crm/v3/objects";

// HubSpot-defined association type ids
const CONTACT_TO_COMPANY = 279;
const DEAL_TO_COMPANY = 341;
const NOTE_TO_CONTACT = 202;

const FIRST_NAMES = [
  "Ava",
  "Ben",
  "Chloe",
  "Diego",
  "Elena",
  "Farah",
  "Gus",
  "Hana",
  "Ivan",
  "Jade",
];
const LAST_NAMES = ["Nguyen", "Patel", "Smith", "Okafor", "Garcia", "Kim", "Rossi", "Muller"];
const COMPANIES = [
  { name: "Acme Robotics", domain: "acmerobotics.example", industry: "MACHINERY" },
  { name: "Bluebird Bakery", domain: "bluebirdbakery.example", industry: "FOOD_BEVERAGES" },
  { name: "Cedar Health", domain: "cedarhealth.example", industry: "HOSPITAL_HEALTH_CARE" },
  { name: "Delta Freight", domain: "deltafreight.example", industry: "LOGISTICS_AND_SUPPLY_CHAIN" },
  { name: "Echo Software", domain: "echosoftware.example", industry: "COMPUTER_SOFTWARE" },
  { name: "Fjord Outdoor", domain: "fjordoutdoor.example", industry: "SPORTING_GOODS" },
];
const CONTACT_COUNT = 40;

type Properties = Record<string, string>;
type Association = {
  to: { id: string };
  types: { associationCategory: "HUBSPOT_DEFINED"; associationTypeId: number }[];
};
type CreateInput = { properties: Properties; associations?: Association[] };

const BatchResponseSchema = z.object({
  results: z.array(
    z.object({ id: z.string(), properties: z.record(z.string(), z.string().nullable()) }),
  ),
});
type CreatedRecord = z.infer<typeof BatchResponseSchema>["results"][number];

const token = z.string().min(1).parse(process.env.HUBSPOT_PRIVATE_APP_TOKEN);

function pick<T>(items: readonly T[], i: number): T {
  const item = items[i % items.length];
  if (item === undefined) throw new Error("pick() called on an empty array");
  return item;
}

function associate(id: string, associationTypeId: number): Association {
  return { to: { id }, types: [{ associationCategory: "HUBSPOT_DEFINED", associationTypeId }] };
}

async function batchCreate(objectType: string, inputs: CreateInput[]): Promise<CreatedRecord[]> {
  const res = await fetch(`${BASE_URL}/${objectType}/batch/create`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ inputs }),
  });
  if (!res.ok) {
    throw new Error(`Creating ${objectType} failed (${res.status}): ${await res.text()}`);
  }
  const { results } = BatchResponseSchema.parse(await res.json());
  console.log(`Created ${results.length} ${objectType}`);
  return results;
}

async function main(): Promise<void> {
  const companies = await batchCreate(
    "companies",
    COMPANIES.map((company) => ({ properties: company })),
  );

  const contactInputs: CreateInput[] = Array.from({ length: CONTACT_COUNT }, (_, i) => {
    const firstname = pick(FIRST_NAMES, i);
    const lastname = pick(LAST_NAMES, i);
    const company = pick(companies, i);
    const domain = company.properties.domain ?? "example.com";
    return {
      properties: {
        firstname,
        lastname,
        email: `${firstname}.${lastname}${i}@${domain}`.toLowerCase(),
        company: company.properties.name ?? "",
        phone: `+1-555-01${String(i).padStart(2, "0")}`,
        jobtitle: i % 3 === 0 ? "Head of Operations" : "Account Manager",
      },
      associations: [associate(company.id, CONTACT_TO_COMPANY)],
    };
  });
  const contacts = await batchCreate("contacts", contactInputs);

  await batchCreate(
    "deals",
    companies.slice(0, 4).map((company, i) => ({
      properties: {
        dealname: `${company.properties.name} renewal`,
        amount: String((i + 1) * 5000),
        pipeline: "default",
        dealstage: "appointmentscheduled",
      },
      associations: [associate(company.id, DEAL_TO_COMPANY)],
    })),
  );

  await batchCreate(
    "notes",
    contacts.slice(0, 5).map((contact) => ({
      properties: {
        hs_note_body: `Intro call with ${contact.properties.firstname}. Interested in a demo next month.`,
        hs_timestamp: new Date().toISOString(),
      },
      associations: [associate(contact.id, NOTE_TO_CONTACT)],
    })),
  );
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
