import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { controlStatsSchema, type ControlStats } from "./control-stats.js";
import { variantResultSchema, type VariantResult } from "./variant-result.js";

export type EvaluatorMetric = {
  /** The Amazon Resource Name (ARN) of the evaluator. */
  evaluatorArn: string;
  controlStats: ControlStats;
  /** The results for each treatment variant compared against the control. */
  variantResults: VariantResult[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluatorMetricSchema: Schema<EvaluatorMetric> = s.object<EvaluatorMetric>(
  {
    evaluatorArn: s.string(),
    controlStats: controlStatsSchema,
    variantResults: s.array(s.lazy(() => variantResultSchema)),
  },
  { additionalProperties: s.json() },
);
