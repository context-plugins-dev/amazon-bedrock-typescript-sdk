import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { guardrailTopicConfigSchema, type GuardrailTopicConfig } from "./guardrail-topic-config.js";
import {
  guardrailTopicsTierConfigSchema,
  type GuardrailTopicsTierConfig,
} from "./guardrail-topics-tier-config.js";

export type GuardrailTopicPolicyConfig = {
  /** A list of policies related to topics that the guardrail should deny. */
  topicsConfig: GuardrailTopicConfig[];
  tierConfig?: GuardrailTopicsTierConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailTopicPolicyConfigSchema: Schema<GuardrailTopicPolicyConfig> =
  s.object<GuardrailTopicPolicyConfig>(
    {
      topicsConfig: s.array(s.lazy(() => guardrailTopicConfigSchema)),
      tierConfig: s.optional(s.lazy(() => guardrailTopicsTierConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
