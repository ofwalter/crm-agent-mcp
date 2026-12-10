/**
 * lib/env.ts
 * What:    Validate process.env once at startup with Zod, then export a typed `env` object.
 *          Like pydantic-settings' BaseSettings, but explicit.
 * Phase:   4
 * TS:      - Inferring types from a runtime schema with `z.infer<typeof schema>`
 *          - `process.env` values are `string | undefined` (why validation matters)
 * Docs:    https://zod.dev/api  (objects, strings, url)  ·  https://zod.dev/basics#inferring-types
 */
import { z } from "zod";

// TODO (Phase 4): fill in one field per variable in .env.example, e.g.
//   HUBSPOT_CLIENT_ID: z.string().min(1),
//   APP_URL: z.url(),
export const envSchema = z.object({});

/**
 * Hand-written placeholder so other files can reference the shape today.
 * TODO (Phase 4): replace this interface with `export type Env = z.infer<typeof envSchema>;`
 */
export interface Env {
  HUBSPOT_CLIENT_ID: string;
  HUBSPOT_CLIENT_SECRET: string;
  HUBSPOT_REDIRECT_URI: string;
  UPSTASH_REDIS_REST_URL: string;
  UPSTASH_REDIS_REST_TOKEN: string;
  ANTHROPIC_API_KEY: string;
  SLACK_BOT_TOKEN: string;
  SLACK_SIGNING_SECRET: string;
  SLACK_CHANNEL_ID: string;
  MCP_BEARER_TOKEN: string;
  APP_URL: string;
}

/** Parse process.env against envSchema. Throwing here is OK: a bad config should crash at boot. */
export function getEnv(): Env {
  throw new Error("TODO (Phase 4): envSchema.parse(process.env) and cache the result");
}
