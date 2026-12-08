import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The action placed on the content by the Guardrail filter. */
export const ActionBedrockAgentRuntimeGuardrailContentFilter = {
  Blocked: "BLOCKED",
} as const;
export type ActionBedrockAgentRuntimeGuardrailContentFilter =
  | (typeof ActionBedrockAgentRuntimeGuardrailContentFilter)[keyof typeof ActionBedrockAgentRuntimeGuardrailContentFilter]
  | (string & {});

export const actionBedrockAgentRuntimeGuardrailContentFilterSchema: EnumSchema<ActionBedrockAgentRuntimeGuardrailContentFilter> =
  s.enumOf<ActionBedrockAgentRuntimeGuardrailContentFilter>(ActionBedrockAgentRuntimeGuardrailContentFilter);
