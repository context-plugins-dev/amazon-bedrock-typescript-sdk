import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedEvaluationCustomMetricConfigSchema,
  type AutomatedEvaluationCustomMetricConfig,
} from "./automated-evaluation-custom-metric-config.js";
import {
  evaluationDatasetMetricConfigSchema,
  type EvaluationDatasetMetricConfig,
} from "./evaluation-dataset-metric-config.js";
import { evaluatorModelConfigSchema, type EvaluatorModelConfig } from "./evaluator-model-config.js";

export type AutomatedEvaluationConfig = {
  /**
   * Configuration details of the prompt datasets and metrics you want to use for your evaluation
   * job.
   */
  datasetMetricConfigs: EvaluationDatasetMetricConfig[];
  /** Exactly one member is set. */
  evaluatorModelConfig?: EvaluatorModelConfig;
  customMetricConfig?: AutomatedEvaluationCustomMetricConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedEvaluationConfigSchema: Schema<AutomatedEvaluationConfig> =
  s.object<AutomatedEvaluationConfig>(
    {
      datasetMetricConfigs: s.array(s.lazy(() => evaluationDatasetMetricConfigSchema)),
      evaluatorModelConfig: s.optional(s.lazy(() => evaluatorModelConfigSchema)),
      customMetricConfig: s.optional(s.lazy(() => automatedEvaluationCustomMetricConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
