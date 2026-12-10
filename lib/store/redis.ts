/**
 * lib/store/redis.ts
 * What:    One shared Upstash Redis client (HTTP-based, works in serverless functions).
 *          Stores OAuth tokens and pending approvals.
 * Phase:   2
 * TS:      - Module-level singletons (a `let` that is created once and reused)
 *          - `import type` vs a normal import
 * Docs:    https://upstash.com/docs/redis/sdks/ts/overview
 */
import type { Redis } from "@upstash/redis";

/** Return the shared Redis client, creating it on first use. */
export function getRedis(): Redis {
  throw new Error("TODO (Phase 2): new Redis({ url, token }) from env, cache in a module variable");
}
