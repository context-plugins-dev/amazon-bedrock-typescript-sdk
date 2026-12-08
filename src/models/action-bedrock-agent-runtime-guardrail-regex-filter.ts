import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The action details for the regex filter used in the Guardrail. */
export const ActionBedrockAgentRuntimeGuardrailRegexFilter = {
  Blocked: "BLOCKED",
  Anonymized: "ANONYMIZED",
} as const;
export type ActionBedrockAgentRuntimeGuardrailRegexFilter =
  | (typeof ActionBedrockAgentRuntimeGuardrailRegexFilter)[keyof typeof ActionBedrockAgentRuntimeGuardrailRegexFilter]
  | (string & {});

export const actionBedrockAgentRuntimeGuardrailRegexFilterSchema: EnumSchema<ActionBedrockAgentRuntimeGuardrailRegexFilter> =
  s.enumOf<ActionBedrockAgentRuntimeGuardrailRegexFilter>(ActionBedrockAgentRuntimeGuardrailRegexFilter);
