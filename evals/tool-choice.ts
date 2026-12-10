/**
 * evals/tool-choice.ts
 * What:    Send each question in questions.json to Claude with the 3 tool definitions,
 *          check which tool it picks (and its args), and print a score like "18/20".
 *          Run with `npm run eval`.
 * Phase:   8
 * TS:      - Importing JSON and validating it with Zod (don't trust the file's shape)
 *          - `Promise.all` / sequential loops with `for...of` + `await`
 * Docs:    https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview
 */

export interface EvalQuestion {
  question: string;
  expectedTool: string;
  expectedArgs: Record<string, unknown>;
}

export interface EvalOutcome {
  question: string;
  expectedTool: string;
  actualTool: string | null;
  toolCorrect: boolean;
  argsCorrect: boolean;
}

/** Read and validate evals/questions.json. */
export async function loadQuestions(): Promise<EvalQuestion[]> {
  throw new Error("TODO (Phase 8): read questions.json and parse it with a Zod schema");
}

/** Ask Claude one question with the tools available and record what it chose. */
export async function runOne(_question: EvalQuestion): Promise<EvalOutcome> {
  throw new Error("TODO (Phase 8): messages.create with tools, find the tool_use block");
}

async function main(): Promise<void> {
  throw new Error("TODO (Phase 8): loadQuestions -> runOne each -> print score");
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
