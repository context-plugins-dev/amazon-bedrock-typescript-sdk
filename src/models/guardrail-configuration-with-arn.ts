import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GuardrailConfigurationWithArn = {
  /** The unique identifier for the guardrail. */
  guardrailIdentifier: string;
  /** The version of the guardrail. */
  guardrailVersion: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailConfigurationWithArnSchema: Schema<GuardrailConfigurationWithArn> =
  s.object<GuardrailConfigurationWithArn>(
    {
      guardrailIdentifier: s.string(),
      guardrailVersion: s.string(),
    },
    { additionalProperties: s.json() },
  );
