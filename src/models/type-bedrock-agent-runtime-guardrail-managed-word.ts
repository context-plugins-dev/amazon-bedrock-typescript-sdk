import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type details for the managed word filter in the Guardrail. */
export const TypeBedrockAgentRuntimeGuardrailManagedWord = {
  Profanity: "PROFANITY",
} as const;
export type TypeBedrockAgentRuntimeGuardrailManagedWord =
  | (typeof TypeBedrockAgentRuntimeGuardrailManagedWord)[keyof typeof TypeBedrockAgentRuntimeGuardrailManagedWord]
  | (string & {});

export const typeBedrockAgentRuntimeGuardrailManagedWordSchema: EnumSchema<TypeBedrockAgentRuntimeGuardrailManagedWord> =
  s.enumOf<TypeBedrockAgentRuntimeGuardrailManagedWord>(TypeBedrockAgentRuntimeGuardrailManagedWord);
