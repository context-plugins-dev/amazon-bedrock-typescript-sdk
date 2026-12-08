import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionSchema, type Action } from "./action.js";
import {
  typeBedrockAgentRuntimeGuardrailTopicSchema,
  type TypeBedrockAgentRuntimeGuardrailTopic,
} from "./type-bedrock-agent-runtime-guardrail-topic.js";

export type BedrockAgentRuntimeGuardrailTopic = {
  /** The name details on a specific topic in the Guardrail. */
  name?: string;
  /** The type details on a specific topic in the Guardrail. */
  type?: TypeBedrockAgentRuntimeGuardrailTopic;
  /** The action details on a specific topic in the Guardrail. */
  action?: Action;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRuntimeGuardrailTopicSchema: Schema<BedrockAgentRuntimeGuardrailTopic> =
  s.object<BedrockAgentRuntimeGuardrailTopic>(
    {
      name: s.optional(s.string()),
      type: s.optional(s.lazy(() => typeBedrockAgentRuntimeGuardrailTopicSchema)),
      action: s.optional(s.lazy(() => actionSchema)),
    },
    { additionalProperties: s.json() },
  );
