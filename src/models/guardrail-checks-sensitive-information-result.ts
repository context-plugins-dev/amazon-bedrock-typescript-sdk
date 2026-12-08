import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  guardrailChecksSensitiveInformationResultEntrySchema,
  type GuardrailChecksSensitiveInformationResultEntry,
} from "./guardrail-checks-sensitive-information-result-entry.js";

export type GuardrailChecksSensitiveInformationResult = {
  /** The detected sensitive information entities. */
  results: GuardrailChecksSensitiveInformationResultEntry[];
  /**
   * Specifies whether the results were truncated because the number of detected entities exceeded
   * the maximum limit.
   */
  truncated?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailChecksSensitiveInformationResultSchema: Schema<GuardrailChecksSensitiveInformationResult> =
  s.object<GuardrailChecksSensitiveInformationResult>(
    {
      results: s.array(s.lazy(() => guardrailChecksSensitiveInformationResultEntrySchema)),
      truncated: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
