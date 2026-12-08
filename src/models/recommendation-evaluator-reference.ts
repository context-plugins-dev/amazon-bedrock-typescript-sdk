import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RecommendationEvaluatorReference = {
  /** The Amazon Resource Name (ARN) of the evaluator. */
  evaluatorArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recommendationEvaluatorReferenceSchema: Schema<RecommendationEvaluatorReference> =
  s.object<RecommendationEvaluatorReference>(
    {
      evaluatorArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
