import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GuardrailUsage = {
  /** The topic policy units processed by the guardrail. */
  topicPolicyUnits: number;
  /** The content policy units processed by the guardrail. */
  contentPolicyUnits: number;
  /** The word policy units processed by the guardrail. */
  wordPolicyUnits: number;
  /** The sensitive information policy units processed by the guardrail. */
  sensitiveInformationPolicyUnits: number;
  /** The sensitive information policy free units processed by the guardrail. */
  sensitiveInformationPolicyFreeUnits: number;
  /** The contextual grounding policy units processed by the guardrail. */
  contextualGroundingPolicyUnits: number;
  /** The content policy image units processed by the guardrail. */
  contentPolicyImageUnits?: number;
  /** The number of text units processed by the automated reasoning policy. */
  automatedReasoningPolicyUnits?: number;
  /**
   * The number of automated reasoning policies that were processed during the guardrail evaluation.
   */
  automatedReasoningPolicies?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailUsageSchema: Schema<GuardrailUsage> = s.object<GuardrailUsage>(
  {
    topicPolicyUnits: s.int(),
    contentPolicyUnits: s.int(),
    wordPolicyUnits: s.int(),
    sensitiveInformationPolicyUnits: s.int(),
    sensitiveInformationPolicyFreeUnits: s.int(),
    contextualGroundingPolicyUnits: s.int(),
    contentPolicyImageUnits: s.optional(s.int()),
    automatedReasoningPolicyUnits: s.optional(s.int()),
    automatedReasoningPolicies: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
