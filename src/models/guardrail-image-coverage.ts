import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GuardrailImageCoverage = {
  /** The count (integer) of images guardrails guarded. */
  guarded?: number;
  /**
   * Represents the total number of images (integer) that were in the request (guarded and
   * unguarded).
   */
  total?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailImageCoverageSchema: Schema<GuardrailImageCoverage> = s.object<GuardrailImageCoverage>(
  {
    guarded: s.optional(s.int()),
    total: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
