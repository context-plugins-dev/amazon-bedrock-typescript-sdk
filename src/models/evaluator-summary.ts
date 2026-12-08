import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { evaluatorStatisticsSchema, type EvaluatorStatistics } from "./evaluator-statistics.js";

export type EvaluatorSummary = {
  /** The unique identifier of the evaluator. */
  evaluatorId?: string;
  /**
   * The name of the dimension that this summary covers. This field is set only for evaluators that
   * use a multi-dimensional rating scale, where each dimension is summarized separately. For
   * single-scale evaluators, this field is not set.
   */
  evaluationDimensionName?: string;
  statistics?: EvaluatorStatistics;
  /** The total number of sessions evaluated by this evaluator. */
  totalEvaluated?: number;
  /** The total number of sessions that failed evaluation by this evaluator. */
  totalFailed?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluatorSummarySchema: Schema<EvaluatorSummary> = s.object<EvaluatorSummary>(
  {
    evaluatorId: s.optional(s.string()),
    evaluationDimensionName: s.optional(s.string()),
    statistics: s.optional(s.lazy(() => evaluatorStatisticsSchema)),
    totalEvaluated: s.optional(s.int()),
    totalFailed: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
