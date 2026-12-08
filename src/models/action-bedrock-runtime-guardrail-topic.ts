import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The action the guardrail should take when it intervenes on a topic. */
export const ActionBedrockRuntimeGuardrailTopic = {
  Blocked: "BLOCKED",
  None: "NONE",
} as const;
export type ActionBedrockRuntimeGuardrailTopic =
  | (typeof ActionBedrockRuntimeGuardrailTopic)[keyof typeof ActionBedrockRuntimeGuardrailTopic]
  | (string & {});

export const actionBedrockRuntimeGuardrailTopicSchema: EnumSchema<ActionBedrockRuntimeGuardrailTopic> =
  s.enumOf<ActionBedrockRuntimeGuardrailTopic>(ActionBedrockRuntimeGuardrailTopic);
