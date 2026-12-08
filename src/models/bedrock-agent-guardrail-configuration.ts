import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BedrockAgentGuardrailConfiguration = {
  /** The unique identifier of the guardrail. */
  guardrailIdentifier?: string;
  /** The version of the guardrail. */
  guardrailVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentGuardrailConfigurationSchema: Schema<BedrockAgentGuardrailConfiguration> =
  s.object<BedrockAgentGuardrailConfiguration>(
    {
      guardrailIdentifier: s.optional(s.string()),
      guardrailVersion: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
