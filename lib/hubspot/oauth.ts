/**
 * lib/hubspot/oauth.ts
 * What:    HubSpot OAuth 2.0: build the consent URL, exchange the code for tokens,
 *          and return a valid access token (refreshing it via Redis when it expires).
 * Phase:   2
 * TS:      - `URL` / `URLSearchParams` (built-in, like urllib.parse)
 *          - Typing timestamps (number of ms) and narrowing optional values
 * Docs:    https://developers.hubspot.com/docs/apps/developer-platform/build-apps/authentication/oauth/oauth-quickstart-guide
 */
import type { Result } from "@/lib/result";

export interface HubSpotTokens {
  accessToken: string;
  refreshToken: string;
  /** Unix time in ms when accessToken expires. */
  expiresAt: number;
}

export interface OAuthError {
  kind: "missing_tokens" | "exchange_failed" | "refresh_failed";
  message: string;
}

export interface InstallUrlOptions {
  clientId: string;
  redirectUri: string;
  scopes: string[];
  /** Random value you also store, to prevent CSRF on the callback. */
  state: string;
}

/** Build the https://app.hubspot.com/oauth/authorize?... URL. Pure function, easy to unit test. */
export function buildInstallUrl(_options: InstallUrlOptions): string {
  throw new Error("TODO (Phase 2): build the authorize URL with URLSearchParams");
}

/** Exchange the ?code from the callback for tokens, and save them to Redis. */
export async function exchangeCode(_code: string): Promise<Result<HubSpotTokens, OAuthError>> {
  throw new Error("TODO (Phase 2): POST to the HubSpot token endpoint, store tokens");
}

/** Return a usable access token, refreshing it first if it is expired or about to expire. */
export async function getAccessToken(): Promise<Result<string, OAuthError>> {
  throw new Error("TODO (Phase 2): read tokens from Redis, refresh if needed");
}
