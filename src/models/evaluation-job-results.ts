import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { evaluatorSummarySchema, type EvaluatorSummary } from "./evaluator-summary.js";

export type EvaluationJobResults = {
  /** The number of sessions that have been successfully evaluated. */
  numberOfSessionsCompleted?: number;
  /** The number of sessions currently being evaluated. */
  numberOfSessionsInProgress?: number;
  /** The number of sessions that failed evaluation. */
  numberOfSessionsFailed?: number;
  /** The total number of sessions included in the batch evaluation. */
  totalNumberOfSessions?: number;
  /** The number of sessions that were ignored during evaluation. */
  numberOfSessionsIgnored?: number;
  /** A list of per-evaluator summary statistics. */
  evaluatorSummaries?: EvaluatorSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationJobResultsSchema: Schema<EvaluationJobResults> = s.object<EvaluationJobResults>(
  {
    numberOfSessionsCompleted: s.optional(s.int()),
    numberOfSessionsInProgress: s.optional(s.int()),
    numberOfSessionsFailed: s.optional(s.int()),
    totalNumberOfSessions: s.optional(s.int()),
    numberOfSessionsIgnored: s.optional(s.int()),
    evaluatorSummaries: s.optional(s.array(s.lazy(() => evaluatorSummarySchema))),
  },
  { additionalProperties: s.json() },
);
