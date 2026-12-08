import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The action of the Guardrail filter to identify and remove PII. */
export const ActionBedrockAgentRuntimeGuardrailPiiEntityFilter = {
  Blocked: "BLOCKED",
  Anonymized: "ANONYMIZED",
} as const;
export type ActionBedrockAgentRuntimeGuardrailPiiEntityFilter =
  | (typeof ActionBedrockAgentRuntimeGuardrailPiiEntityFilter)[keyof typeof ActionBedrockAgentRuntimeGuardrailPiiEntityFilter]
  | (string & {});

export const actionBedrockAgentRuntimeGuardrailPiiEntityFilterSchema: EnumSchema<ActionBedrockAgentRuntimeGuardrailPiiEntityFilter> =
  s.enumOf<ActionBedrockAgentRuntimeGuardrailPiiEntityFilter>(
    ActionBedrockAgentRuntimeGuardrailPiiEntityFilter,
  );
