import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The confidence level regarding the content detected in the filter by the Guardrail. */
export const ConfidenceBedrockAgentRuntimeGuardrailContentFilter = {
  None: "NONE",
  Low: "LOW",
  Medium: "MEDIUM",
  High: "HIGH",
} as const;
export type ConfidenceBedrockAgentRuntimeGuardrailContentFilter =
  | (typeof ConfidenceBedrockAgentRuntimeGuardrailContentFilter)[keyof typeof ConfidenceBedrockAgentRuntimeGuardrailContentFilter]
  | (string & {});

export const confidenceBedrockAgentRuntimeGuardrailContentFilterSchema: EnumSchema<ConfidenceBedrockAgentRuntimeGuardrailContentFilter> =
  s.enumOf<ConfidenceBedrockAgentRuntimeGuardrailContentFilter>(
    ConfidenceBedrockAgentRuntimeGuardrailContentFilter,
  );
