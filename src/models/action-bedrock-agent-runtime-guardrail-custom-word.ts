import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The action details for the custom word filter in the Guardrail. */
export const ActionBedrockAgentRuntimeGuardrailCustomWord = {
  Blocked: "BLOCKED",
} as const;
export type ActionBedrockAgentRuntimeGuardrailCustomWord =
  | (typeof ActionBedrockAgentRuntimeGuardrailCustomWord)[keyof typeof ActionBedrockAgentRuntimeGuardrailCustomWord]
  | (string & {});

export const actionBedrockAgentRuntimeGuardrailCustomWordSchema: EnumSchema<ActionBedrockAgentRuntimeGuardrailCustomWord> =
  s.enumOf<ActionBedrockAgentRuntimeGuardrailCustomWord>(ActionBedrockAgentRuntimeGuardrailCustomWord);
