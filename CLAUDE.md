# CLAUDE.md

Learning + portfolio project: a TypeScript MCP server (Next.js App Router on Vercel) that lets
Claude find customers, summarize them, and propose follow-up tasks in a free HubSpot CRM.
Every write waits for a human to click Approve in Slack. A HubSpot new-contact webhook gets an
AI summary posted to Slack. Vitest tests + a 20-question tool-choice eval (`evals/`).

@AGENTS.md

## How to work with me

- I'm learning TypeScript (strong in Python, new-ish to JS/TS). Explain TS concepts and syntax
  when they come up, and compare them to Python where it helps.
- **Core logic** (anything in `lib/` or a route handler in `app/api/`): give hints and
  explanations first. Write the code only when I explicitly ask for it.
- **Fine to write directly:** boilerplate, config, CSS, CI, test scaffolding, seed data.
- After I write code, review it for bugs, type safety, and idiomatic TS.
- At the end of a phase, offer to quiz me with 5 questions about my own code.
- Stubs throw `new Error("TODO (Phase N): ...")`. Unused stub params start with `_`;
  remove the underscore when implementing.

## Architecture rules

- Writes to HubSpot happen **only** in `app/api/slack/actions` after approval.
- MCP tools never write. `create_follow_up_task` only creates a PendingAction + Slack request.
- Validate all external input with Zod (requests, webhooks, API responses, env, JSON files).
- Inside `lib/`, return errors as `Result` values (`lib/result.ts`), not thrown exceptions.
- Never put real secrets in files. Secrets live in `.env.local` (gitignored); names in `.env.example`.

## Commands

- `npm run dev`: local server at http://localhost:3000 (health: `/api/health`)
- `npm run typecheck` · `npm run lint` · `npm test`: **all three must pass before a commit**
- `npm run build` · `npm run format` · `npm run seed` · `npm run eval`

## Git

- Create a commit automatically after every logical change. One change per commit; never
  bundle unrelated changes. Run typecheck, lint, and test first.
- Message: one sentence max, lowercase, imperative, with a Conventional Commits prefix:
  `feat:` `fix:` `docs:` `style:` `refactor:` `perf:` `test:` `build:` `ci:` `chore:` `revert:`
  - e.g. `feat: add searchContacts to hubspot client`, `test: cover slack signature expiry`
- Never commit `.env.local` or any secret. Don't push unless I ask.
