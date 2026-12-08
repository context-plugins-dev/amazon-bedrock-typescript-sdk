import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GuardrailAutomatedReasoningPolicyConfig = {
  /** The list of Automated Reasoning policy ARNs to include in the guardrail configuration. */
  policies: string[];
  /**
   * The confidence threshold for triggering guardrail actions based on Automated Reasoning policy
   * violations.
   */
  confidenceThreshold?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailAutomatedReasoningPolicyConfigSchema: Schema<GuardrailAutomatedReasoningPolicyConfig> =
  s.object<GuardrailAutomatedReasoningPolicyConfig>(
    {
      policies: s.array(s.string()),
      confidenceThreshold: s.optional(s.float64()),
    },
    { additionalProperties: s.json() },
  );
