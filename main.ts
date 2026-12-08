// One-Shot TypeScript Prompt Formula — entry program.
// Writes one original prompt formula to /output/entry.txt.
// The formula is a fixed string: no input, no network, no clock, no randomness.
// Gate: /output/entry.txt must be UTF-8 text, 1 to 1000 characters, not only whitespace.
// Determinism: the same fixed string is written on every run; nothing varies between runs.
// Judge criteria, in the brief's own order:
// (1) A reusable prompt formula to ship a clean, zero-bug TypeScript app in one shot.
// (2) Concrete constraints: strict typing with no escape hatches, explicit error handling, tests, build and lint gate.
// (3) A verification loop with proof required before the app is called shipped.
// (4) Reusability across projects via placeholders and short variants.
// (5) Clarity and economy: paste as written, every line earns its place.
import { mkdirSync, writeFileSync } from "node:fs";

const FORMULA =
  "Paste as written; fill every [BRACKET] first.\n" +
  "\n" +
  "ROLE: You are a senior TypeScript engineer building [APP] for [USERS] on [STACK].\n" +
  "\n" +
  "NON-NEGOTIABLE: strict TypeScript with no `any`, no @ts-ignore, and no unused code. Handle every failure explicitly: validate inputs at boundaries, return typed Results or throw named errors, never return silent undefined. Keep each function small, single-purpose, and tested.\n" +
  "\n" +
  "BUILD [FEATURES], then prove it: run `npm run build`, `npm test`, and `npm run lint` until all three pass with zero errors and zero warnings. Fix the cause; never suppress a check. Re-read the diff for type escapes, unhandled promises, and untested branches.\n" +
  "\n" +
  "SHIP ONLY WITH PROOF: paste the build, test, and lint output, list files changed, and state every assumption left. If any gate fails, the app is not shipped.\n" +
  "\n" +
  "VARIANTS: add MINIMAL for a prototype (test core paths only) or STRICT for production (add an end-to-end test and a README).";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORMULA, "utf8");
