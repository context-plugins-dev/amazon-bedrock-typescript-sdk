import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GuardrailAutomatedReasoningPolicy = {
  /**
   * The list of Automated Reasoning policy ARNs that should be applied as part of this guardrail
   * configuration.
   */
  policies: string[];
  /**
   * The minimum confidence level required for Automated Reasoning policy violations to trigger
   * guardrail actions. Values range from 0.0 to 1.0.
   */
  confidenceThreshold?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailAutomatedReasoningPolicySchema: Schema<GuardrailAutomatedReasoningPolicy> =
  s.object<GuardrailAutomatedReasoningPolicy>(
    {
      policies: s.array(s.string()),
      confidenceThreshold: s.optional(s.float64()),
    },
    { additionalProperties: s.json() },
  );
