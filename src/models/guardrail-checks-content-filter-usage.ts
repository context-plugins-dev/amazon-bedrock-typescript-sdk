import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GuardrailChecksContentFilterUsage = {
  /** The number of text units consumed by the content filter check. */
  textUnits: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailChecksContentFilterUsageSchema: Schema<GuardrailChecksContentFilterUsage> =
  s.object<GuardrailChecksContentFilterUsage>(
    {
      textUnits: s.int(),
    },
    { additionalProperties: s.json() },
  );
