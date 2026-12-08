import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionBedrockAgentRuntimeGuardrailManagedWordSchema,
  type ActionBedrockAgentRuntimeGuardrailManagedWord,
} from "./action-bedrock-agent-runtime-guardrail-managed-word.js";
import {
  typeBedrockAgentRuntimeGuardrailManagedWordSchema,
  type TypeBedrockAgentRuntimeGuardrailManagedWord,
} from "./type-bedrock-agent-runtime-guardrail-managed-word.js";

export type BedrockAgentRuntimeGuardrailManagedWord = {
  /** The match details for the managed word filter in the Guardrail. */
  match?: string;
  /** The type details for the managed word filter in the Guardrail. */
  type?: TypeBedrockAgentRuntimeGuardrailManagedWord;
  /** The action details for the managed word filter in the Guardrail. */
  action?: ActionBedrockAgentRuntimeGuardrailManagedWord;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRuntimeGuardrailManagedWordSchema: Schema<BedrockAgentRuntimeGuardrailManagedWord> =
  s.object<BedrockAgentRuntimeGuardrailManagedWord>(
    {
      match: s.optional(s.string()),
      type: s.optional(s.lazy(() => typeBedrockAgentRuntimeGuardrailManagedWordSchema)),
      action: s.optional(s.lazy(() => actionBedrockAgentRuntimeGuardrailManagedWordSchema)),
    },
    { additionalProperties: s.json() },
  );
