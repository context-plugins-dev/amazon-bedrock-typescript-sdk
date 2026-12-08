import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dimensionRatingScaleSchema, type DimensionRatingScale } from "./dimension-rating-scale.js";

export type EvaluationDimension = {
  /**
   * The name of the dimension. This name is unique within the evaluator and identifies the
   * dimension's results.
   */
  dimensionName: string;
  /**
   * The instruction to the evaluator model for this dimension, describing what the model should
   * judge when scoring the dimension.
   */
  dimensionInstruction: string;
  /** Exactly one member is set. */
  dimensionRatingScale: DimensionRatingScale;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationDimensionSchema: Schema<EvaluationDimension> = s.object<EvaluationDimension>(
  {
    dimensionName: s.string(),
    dimensionInstruction: s.string(),
    dimensionRatingScale: dimensionRatingScaleSchema,
  },
  { additionalProperties: s.json() },
);
