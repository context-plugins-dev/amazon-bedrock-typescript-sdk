import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The action details for the managed word filter in the Guardrail. */
export const ActionBedrockAgentRuntimeGuardrailManagedWord = {
  Blocked: "BLOCKED",
} as const;
export type ActionBedrockAgentRuntimeGuardrailManagedWord =
  | (typeof ActionBedrockAgentRuntimeGuardrailManagedWord)[keyof typeof ActionBedrockAgentRuntimeGuardrailManagedWord]
  | (string & {});

export const actionBedrockAgentRuntimeGuardrailManagedWordSchema: EnumSchema<ActionBedrockAgentRuntimeGuardrailManagedWord> =
  s.enumOf<ActionBedrockAgentRuntimeGuardrailManagedWord>(ActionBedrockAgentRuntimeGuardrailManagedWord);
