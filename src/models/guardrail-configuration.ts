import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GuardrailConfiguration = {
  /** The unique identifier for the guardrail. */
  guardrailId: string;
  /** The version of the guardrail. */
  guardrailVersion: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailConfigurationSchema: Schema<GuardrailConfiguration> = s.object<GuardrailConfiguration>(
  {
    guardrailId: s.string(),
    guardrailVersion: s.string(),
  },
  { additionalProperties: s.json() },
);
