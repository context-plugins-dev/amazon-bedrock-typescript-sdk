import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The prompt attack category that was evaluated. */
export const CategoryGuardrailChecksPromptAttackResultEntry = {
  Jailbreak: "JAILBREAK",
  PromptInjection: "PROMPT_INJECTION",
  PromptLeakage: "PROMPT_LEAKAGE",
} as const;
export type CategoryGuardrailChecksPromptAttackResultEntry =
  | (typeof CategoryGuardrailChecksPromptAttackResultEntry)[keyof typeof CategoryGuardrailChecksPromptAttackResultEntry]
  | (string & {});

export const categoryGuardrailChecksPromptAttackResultEntrySchema: EnumSchema<CategoryGuardrailChecksPromptAttackResultEntry> =
  s.enumOf<CategoryGuardrailChecksPromptAttackResultEntry>(CategoryGuardrailChecksPromptAttackResultEntry);
