import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionBedrockRuntimeGuardrailTopicSchema,
  type ActionBedrockRuntimeGuardrailTopic,
} from "./action-bedrock-runtime-guardrail-topic.js";

export type BedrockRuntimeGuardrailTopic = {
  /** The name for the guardrail. */
  name: string;
  /**
   * The type behavior that the guardrail should perform when the model detects the topic.
   *
   * @default "DENY"
   */
  type?: "DENY";
  /** The action the guardrail should take when it intervenes on a topic. */
  action: ActionBedrockRuntimeGuardrailTopic;
  /** Indicates whether topic content that breaches the guardrail configuration is detected. */
  detected?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockRuntimeGuardrailTopicSchema: Schema<BedrockRuntimeGuardrailTopic> =
  s.object<BedrockRuntimeGuardrailTopic>(
    {
      name: s.string(),
      type: s.defaulted(s.literal("DENY"), "DENY"),
      action: actionBedrockRuntimeGuardrailTopicSchema,
      detected: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
