import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customMetricBedrockEvaluatorModelSchema,
  type CustomMetricBedrockEvaluatorModel,
} from "./custom-metric-bedrock-evaluator-model.js";

export type CustomMetricEvaluatorModelConfig = {
  /** Defines the model you want to evaluate custom metrics in an Amazon Bedrock evaluation job. */
  bedrockEvaluatorModels: CustomMetricBedrockEvaluatorModel[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customMetricEvaluatorModelConfigSchema: Schema<CustomMetricEvaluatorModelConfig> =
  s.object<CustomMetricEvaluatorModelConfig>(
    {
      bedrockEvaluatorModels: s.array(s.lazy(() => customMetricBedrockEvaluatorModelSchema)),
    },
    { additionalProperties: s.json() },
  );
