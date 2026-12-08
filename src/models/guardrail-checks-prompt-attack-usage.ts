import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GuardrailChecksPromptAttackUsage = {
  /** The number of text units consumed by the prompt attack check. */
  textUnits: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailChecksPromptAttackUsageSchema: Schema<GuardrailChecksPromptAttackUsage> =
  s.object<GuardrailChecksPromptAttackUsage>(
    {
      textUnits: s.int(),
    },
    { additionalProperties: s.json() },
  );
