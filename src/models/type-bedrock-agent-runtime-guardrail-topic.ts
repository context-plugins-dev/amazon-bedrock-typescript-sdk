import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type details on a specific topic in the Guardrail. */
export const TypeBedrockAgentRuntimeGuardrailTopic = {
  Deny: "DENY",
} as const;
export type TypeBedrockAgentRuntimeGuardrailTopic =
  | (typeof TypeBedrockAgentRuntimeGuardrailTopic)[keyof typeof TypeBedrockAgentRuntimeGuardrailTopic]
  | (string & {});

export const typeBedrockAgentRuntimeGuardrailTopicSchema: EnumSchema<TypeBedrockAgentRuntimeGuardrailTopic> =
  s.enumOf<TypeBedrockAgentRuntimeGuardrailTopic>(TypeBedrockAgentRuntimeGuardrailTopic);
