import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { guardrailTopicSchema, type GuardrailTopic } from "./guardrail-topic.js";
import { guardrailTopicsTierSchema, type GuardrailTopicsTier } from "./guardrail-topics-tier.js";

export type GuardrailTopicPolicy = {
  /** A list of policies related to topics that the guardrail should deny. */
  topics: GuardrailTopic[];
  tier?: GuardrailTopicsTier;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailTopicPolicySchema: Schema<GuardrailTopicPolicy> = s.object<GuardrailTopicPolicy>(
  {
    topics: s.array(s.lazy(() => guardrailTopicSchema)),
    tier: s.optional(s.lazy(() => guardrailTopicsTierSchema)),
  },
  { additionalProperties: s.json() },
);
