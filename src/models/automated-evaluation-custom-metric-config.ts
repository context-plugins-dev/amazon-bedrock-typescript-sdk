import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedEvaluationCustomMetricSourceSchema,
  type AutomatedEvaluationCustomMetricSource,
} from "./automated-evaluation-custom-metric-source.js";
import {
  customMetricEvaluatorModelConfigSchema,
  type CustomMetricEvaluatorModelConfig,
} from "./custom-metric-evaluator-model-config.js";

export type AutomatedEvaluationCustomMetricConfig = {
  /** Defines a list of custom metrics to be used in an Amazon Bedrock evaluation job. */
  customMetrics: AutomatedEvaluationCustomMetricSource[];
  evaluatorModelConfig: CustomMetricEvaluatorModelConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedEvaluationCustomMetricConfigSchema: Schema<AutomatedEvaluationCustomMetricConfig> =
  s.object<AutomatedEvaluationCustomMetricConfig>(
    {
      customMetrics: s.array(s.lazy(() => automatedEvaluationCustomMetricSourceSchema)),
      evaluatorModelConfig: customMetricEvaluatorModelConfigSchema,
    },
    { additionalProperties: s.json() },
  );
