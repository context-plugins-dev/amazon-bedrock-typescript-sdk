import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  recommendationEvaluatorReferenceSchema,
  type RecommendationEvaluatorReference,
} from "./recommendation-evaluator-reference.js";

export type RecommendationEvaluationConfig = {
  /** The list of evaluators to use for assessing recommendation quality. */
  evaluators: RecommendationEvaluatorReference[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recommendationEvaluationConfigSchema: Schema<RecommendationEvaluationConfig> =
  s.object<RecommendationEvaluationConfig>(
    {
      evaluators: s.array(s.lazy(() => recommendationEvaluatorReferenceSchema)),
    },
    { additionalProperties: s.json() },
  );
