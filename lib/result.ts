/**
 * lib/result.ts
 * What:    A Result<T, E> type so functions in lib/ return errors as values instead of throwing.
 *          Think of it like returning a tagged tuple in Python: ("ok", value) | ("err", error).
 * Phase:   3
 * TS:      - Discriminated unions (the `ok` field is the "tag" TS uses to narrow the type)
 *          - Generics with defaults (`E = Error`) and the `never` type
 * Docs:    https://www.typescriptlang.org/docs/handbook/2/narrowing.html#discriminated-unions
 */

// The type is defined here because every other stub's signature depends on it.
// TODO (Phase 3): read it, make sure you can explain why `if (r.ok)` narrows it.
export type Result<T, E = Error> = { ok: true; value: T } | { ok: false; error: E };

/** Wrap a success value. */
export function ok<T>(_value: T): Result<T, never> {
  throw new Error("TODO (Phase 3): return the success variant of Result");
}

/** Wrap an error value. */
export function err<E>(_error: E): Result<never, E> {
  throw new Error("TODO (Phase 3): return the failure variant of Result");
}

/** Return the value or a fallback if the result is an error. */
export function unwrapOr<T, E>(_result: Result<T, E>, _fallback: T): T {
  throw new Error("TODO (Phase 3): narrow on result.ok and return value or fallback");
}
