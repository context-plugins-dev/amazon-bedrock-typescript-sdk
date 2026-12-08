import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The action details on a specific topic in the Guardrail. */
export const ActionBedrockAgentRuntimeGuardrailTopic = {
  Blocked: "BLOCKED",
} as const;
export type ActionBedrockAgentRuntimeGuardrailTopic =
  | (typeof ActionBedrockAgentRuntimeGuardrailTopic)[keyof typeof ActionBedrockAgentRuntimeGuardrailTopic]
  | (string & {});

export const actionBedrockAgentRuntimeGuardrailTopicSchema: EnumSchema<ActionBedrockAgentRuntimeGuardrailTopic> =
  s.enumOf<ActionBedrockAgentRuntimeGuardrailTopic>(ActionBedrockAgentRuntimeGuardrailTopic);
