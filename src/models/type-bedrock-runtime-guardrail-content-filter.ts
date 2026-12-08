import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The guardrail type. */
export const TypeBedrockRuntimeGuardrailContentFilter = {
  Insults: "INSULTS",
  Hate: "HATE",
  Sexual: "SEXUAL",
  Violence: "VIOLENCE",
  Misconduct: "MISCONDUCT",
  PromptAttack: "PROMPT_ATTACK",
} as const;
export type TypeBedrockRuntimeGuardrailContentFilter =
  | (typeof TypeBedrockRuntimeGuardrailContentFilter)[keyof typeof TypeBedrockRuntimeGuardrailContentFilter]
  | (string & {});

export const typeBedrockRuntimeGuardrailContentFilterSchema: EnumSchema<TypeBedrockRuntimeGuardrailContentFilter> =
  s.enumOf<TypeBedrockRuntimeGuardrailContentFilter>(TypeBedrockRuntimeGuardrailContentFilter);
