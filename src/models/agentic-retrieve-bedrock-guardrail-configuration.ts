import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AgenticRetrieveBedrockGuardrailConfiguration = {
  /** The unique identifier of the guardrail. */
  guardrailId: string;
  /** The version of the guardrail to use. */
  guardrailVersion: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agenticRetrieveBedrockGuardrailConfigurationSchema: Schema<AgenticRetrieveBedrockGuardrailConfiguration> =
  s.object<AgenticRetrieveBedrockGuardrailConfiguration>(
    {
      guardrailId: s.string(),
      guardrailVersion: s.string(),
    },
    { additionalProperties: s.json() },
  );
