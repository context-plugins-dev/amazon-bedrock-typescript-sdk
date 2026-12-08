import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CustomMetricBedrockEvaluatorModel = {
  /**
   * The Amazon Resource Name (ARN) of the evaluator model for custom metrics. For a list of
   * supported evaluator models, see Evaluate model performance using another LLM as a judge and
   * Evaluate the performance of RAG sources using Amazon Bedrock evaluations.
   */
  modelIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customMetricBedrockEvaluatorModelSchema: Schema<CustomMetricBedrockEvaluatorModel> =
  s.object<CustomMetricBedrockEvaluatorModel>(
    {
      modelIdentifier: s.string(),
    },
    { additionalProperties: s.json() },
  );
