import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GuardrailChecksSensitiveInformationUsage = {
  /** The number of text units consumed by the sensitive information check. */
  textUnits: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailChecksSensitiveInformationUsageSchema: Schema<GuardrailChecksSensitiveInformationUsage> =
  s.object<GuardrailChecksSensitiveInformationUsage>(
    {
      textUnits: s.int(),
    },
    { additionalProperties: s.json() },
  );
