import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionBedrockAgentRuntimeGuardrailCustomWordSchema,
  type ActionBedrockAgentRuntimeGuardrailCustomWord,
} from "./action-bedrock-agent-runtime-guardrail-custom-word.js";

export type BedrockAgentRuntimeGuardrailCustomWord = {
  /** The match details for the custom word filter in the Guardrail. */
  match?: string;
  /** The action details for the custom word filter in the Guardrail. */
  action?: ActionBedrockAgentRuntimeGuardrailCustomWord;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRuntimeGuardrailCustomWordSchema: Schema<BedrockAgentRuntimeGuardrailCustomWord> =
  s.object<BedrockAgentRuntimeGuardrailCustomWord>(
    {
      match: s.optional(s.string()),
      action: s.optional(s.lazy(() => actionBedrockAgentRuntimeGuardrailCustomWordSchema)),
    },
    { additionalProperties: s.json() },
  );
