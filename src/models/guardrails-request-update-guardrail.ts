import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  guardrailAutomatedReasoningPolicyConfigSchema,
  type GuardrailAutomatedReasoningPolicyConfig,
} from "./guardrail-automated-reasoning-policy-config.js";
import {
  guardrailContentPolicyConfigSchema,
  type GuardrailContentPolicyConfig,
} from "./guardrail-content-policy-config.js";
import {
  guardrailContextualGroundingPolicyConfigSchema,
  type GuardrailContextualGroundingPolicyConfig,
} from "./guardrail-contextual-grounding-policy-config.js";
import {
  guardrailCrossRegionConfigSchema,
  type GuardrailCrossRegionConfig,
} from "./guardrail-cross-region-config.js";
import {
  guardrailSensitiveInformationPolicyConfigSchema,
  type GuardrailSensitiveInformationPolicyConfig,
} from "./guardrail-sensitive-information-policy-config.js";
import {
  guardrailTopicPolicyConfigSchema,
  type GuardrailTopicPolicyConfig,
} from "./guardrail-topic-policy-config.js";
import {
  guardrailWordPolicyConfigSchema,
  type GuardrailWordPolicyConfig,
} from "./guardrail-word-policy-config.js";

export type GuardrailsRequestUpdateGuardrail = {
  /** A name for the guardrail. */
  name: string;
  /** A description of the guardrail. */
  description?: string;
  topicPolicyConfig?: GuardrailTopicPolicyConfig;
  contentPolicyConfig?: GuardrailContentPolicyConfig;
  wordPolicyConfig?: GuardrailWordPolicyConfig;
  sensitiveInformationPolicyConfig?: GuardrailSensitiveInformationPolicyConfig;
  contextualGroundingPolicyConfig?: GuardrailContextualGroundingPolicyConfig;
  automatedReasoningPolicyConfig?: GuardrailAutomatedReasoningPolicyConfig;
  crossRegionConfig?: GuardrailCrossRegionConfig;
  /** The message to return when the guardrail blocks a prompt. */
  blockedInputMessaging: string;
  /** The message to return when the guardrail blocks a model response. */
  blockedOutputsMessaging: string;
  /** The ARN of the KMS key with which to encrypt the guardrail. */
  kmsKeyId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailsRequestUpdateGuardrailSchema: Schema<GuardrailsRequestUpdateGuardrail> =
  s.object<GuardrailsRequestUpdateGuardrail>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      topicPolicyConfig: s.optional(s.lazy(() => guardrailTopicPolicyConfigSchema)),
      contentPolicyConfig: s.optional(s.lazy(() => guardrailContentPolicyConfigSchema)),
      wordPolicyConfig: s.optional(s.lazy(() => guardrailWordPolicyConfigSchema)),
      sensitiveInformationPolicyConfig: s.optional(
        s.lazy(() => guardrailSensitiveInformationPolicyConfigSchema),
      ),
      contextualGroundingPolicyConfig: s.optional(
        s.lazy(() => guardrailContextualGroundingPolicyConfigSchema),
      ),
      automatedReasoningPolicyConfig: s.optional(s.lazy(() => guardrailAutomatedReasoningPolicyConfigSchema)),
      crossRegionConfig: s.optional(s.lazy(() => guardrailCrossRegionConfigSchema)),
      blockedInputMessaging: s.string(),
      blockedOutputsMessaging: s.string(),
      kmsKeyId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
