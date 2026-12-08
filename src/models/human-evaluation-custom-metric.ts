import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HumanEvaluationCustomMetric = {
  /** The name of the metric. Your human evaluators will see this name in the evaluation UI. */
  name: string;
  /**
   * An optional description of the metric. Use this parameter to provide more details about the
   * metric.
   */
  description?: string;
  /**
   * Choose how you want your human workers to evaluation your model. Valid values for rating
   * methods are ThumbsUpDown, IndividualLikertScale,ComparisonLikertScale, ComparisonChoice, and
   * ComparisonRank
   */
  ratingMethod: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const humanEvaluationCustomMetricSchema: Schema<HumanEvaluationCustomMetric> =
  s.object<HumanEvaluationCustomMetric>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      ratingMethod: s.string(),
    },
    { additionalProperties: s.json() },
  );
