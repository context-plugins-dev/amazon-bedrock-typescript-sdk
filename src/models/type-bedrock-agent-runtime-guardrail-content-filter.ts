import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of content detected in the filter by the Guardrail. */
export const TypeBedrockAgentRuntimeGuardrailContentFilter = {
  Insults: "INSULTS",
  Hate: "HATE",
  Sexual: "SEXUAL",
  Violence: "VIOLENCE",
  Misconduct: "MISCONDUCT",
  PromptAttack: "PROMPT_ATTACK",
} as const;
export type TypeBedrockAgentRuntimeGuardrailContentFilter =
  | (typeof TypeBedrockAgentRuntimeGuardrailContentFilter)[keyof typeof TypeBedrockAgentRuntimeGuardrailContentFilter]
  | (string & {});

export const typeBedrockAgentRuntimeGuardrailContentFilterSchema: EnumSchema<TypeBedrockAgentRuntimeGuardrailContentFilter> =
  s.enumOf<TypeBedrockAgentRuntimeGuardrailContentFilter>(TypeBedrockAgentRuntimeGuardrailContentFilter);
