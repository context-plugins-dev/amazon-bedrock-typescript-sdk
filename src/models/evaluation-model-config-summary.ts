import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EvaluationModelConfigSummary = {
  /** The Amazon Resource Names (ARNs) of the models used for the evaluation job. */
  bedrockModelIdentifiers?: string[];
  /**
   * A label that identifies the models used for a model evaluation job where you provide your own
   * inference response data.
   */
  precomputedInferenceSourceIdentifiers?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationModelConfigSummarySchema: Schema<EvaluationModelConfigSummary> =
  s.object<EvaluationModelConfigSummary>(
    {
      bedrockModelIdentifiers: s.optional(s.array(s.string())),
      precomputedInferenceSourceIdentifiers: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
