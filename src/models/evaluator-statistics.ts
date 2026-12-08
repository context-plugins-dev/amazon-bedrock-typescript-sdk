import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EvaluatorStatistics = {
  /** The average score across all evaluated sessions for this evaluator. */
  averageScore?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluatorStatisticsSchema: Schema<EvaluatorStatistics> = s.object<EvaluatorStatistics>(
  {
    averageScore: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
