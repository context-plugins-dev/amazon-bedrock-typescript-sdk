import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The prompt attack category to evaluate. */
export const CategoryGuardrailChecksPromptAttackCategoryConfig = {
  Jailbreak: "JAILBREAK",
  PromptInjection: "PROMPT_INJECTION",
  PromptLeakage: "PROMPT_LEAKAGE",
} as const;
export type CategoryGuardrailChecksPromptAttackCategoryConfig =
  | (typeof CategoryGuardrailChecksPromptAttackCategoryConfig)[keyof typeof CategoryGuardrailChecksPromptAttackCategoryConfig]
  | (string & {});

export const categoryGuardrailChecksPromptAttackCategoryConfigSchema: EnumSchema<CategoryGuardrailChecksPromptAttackCategoryConfig> =
  s.enumOf<CategoryGuardrailChecksPromptAttackCategoryConfig>(
    CategoryGuardrailChecksPromptAttackCategoryConfig,
  );
