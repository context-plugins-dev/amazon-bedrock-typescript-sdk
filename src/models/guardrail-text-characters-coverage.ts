import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GuardrailTextCharactersCoverage = {
  /** The text characters that were guarded by the guardrail coverage. */
  guarded?: number;
  /** The total text characters by the guardrail coverage. */
  total?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailTextCharactersCoverageSchema: Schema<GuardrailTextCharactersCoverage> =
  s.object<GuardrailTextCharactersCoverage>(
    {
      guarded: s.optional(s.int()),
      total: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
