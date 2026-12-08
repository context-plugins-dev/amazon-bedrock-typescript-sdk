import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { evaluatorMetricSchema, type EvaluatorMetric } from "./evaluator-metric.js";

export type AbTestResults = {
  /** The timestamp when the analysis was performed. */
  analysisTimestamp?: string;
  /** The per-evaluator metrics comparing control and treatment variants. */
  evaluatorMetrics: EvaluatorMetric[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const abTestResultsSchema: Schema<AbTestResults> = s.object<AbTestResults>(
  {
    analysisTimestamp: s.optional(s.string()),
    evaluatorMetrics: s.array(s.lazy(() => evaluatorMetricSchema)),
  },
  { additionalProperties: s.json() },
);
