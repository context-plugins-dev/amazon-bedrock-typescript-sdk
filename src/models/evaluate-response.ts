import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { evaluationResultContentSchema, type EvaluationResultContent } from "./evaluation-result-content.js";

export type EvaluateResponse = {
  /**
   * The detailed evaluation results containing scores, explanations, and metadata. Includes the
   * evaluator information, numerical or categorical ratings based on the evaluator's rating scale,
   * and token usage statistics for the evaluation process.
   */
  evaluationResults: EvaluationResultContent[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluateResponseSchema: Schema<EvaluateResponse> = s.object<EvaluateResponse>(
  {
    evaluationResults: s.array(s.lazy(() => evaluationResultContentSchema)),
  },
  { additionalProperties: s.json() },
);
