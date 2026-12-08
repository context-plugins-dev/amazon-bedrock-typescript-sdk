import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  evaluationDatasetMetricConfigSchema,
  type EvaluationDatasetMetricConfig,
} from "./evaluation-dataset-metric-config.js";
import {
  humanEvaluationCustomMetricSchema,
  type HumanEvaluationCustomMetric,
} from "./human-evaluation-custom-metric.js";
import { humanWorkflowConfigSchema, type HumanWorkflowConfig } from "./human-workflow-config.js";

export type HumanEvaluationConfig = {
  humanWorkflowConfig?: HumanWorkflowConfig;
  /**
   * A HumanEvaluationCustomMetric object. It contains the names the metrics, how the metrics are to
   * be evaluated, an optional description.
   */
  customMetrics?: HumanEvaluationCustomMetric[];
  /**
   * Use to specify the metrics, task, and prompt dataset to be used in your model evaluation job.
   */
  datasetMetricConfigs: EvaluationDatasetMetricConfig[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const humanEvaluationConfigSchema: Schema<HumanEvaluationConfig> = s.object<HumanEvaluationConfig>(
  {
    humanWorkflowConfig: s.optional(s.lazy(() => humanWorkflowConfigSchema)),
    customMetrics: s.optional(s.array(s.lazy(() => humanEvaluationCustomMetricSchema))),
    datasetMetricConfigs: s.array(s.lazy(() => evaluationDatasetMetricConfigSchema)),
  },
  { additionalProperties: s.json() },
);
