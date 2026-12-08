import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EvaluationPrecomputedInferenceSource = {
  /**
   * A label that identifies a model used in a model evaluation job where you provide your own
   * inference response data.
   */
  inferenceSourceIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationPrecomputedInferenceSourceSchema: Schema<EvaluationPrecomputedInferenceSource> =
  s.object<EvaluationPrecomputedInferenceSource>(
    {
      inferenceSourceIdentifier: s.string(),
    },
    { additionalProperties: s.json() },
  );
