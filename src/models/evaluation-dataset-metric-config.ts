import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { evaluationDatasetSchema, type EvaluationDataset } from "./evaluation-dataset.js";
import { taskTypeSchema, type TaskType } from "./task-type.js";

export type EvaluationDatasetMetricConfig = {
  /**
   * The the type of task you want to evaluate for your evaluation job. This applies only to model
   * evaluation jobs and is ignored for knowledge base evaluation jobs.
   */
  taskType: TaskType;
  dataset: EvaluationDataset;
  /**
   * The names of the metrics you want to use for your evaluation job. For knowledge base evaluation
   * jobs that evaluate retrieval only, valid values are "Builtin.ContextRelevance",
   * "Builtin.ContextCoverage". For knowledge base evaluation jobs that evaluate retrieval with
   * response generation, valid values are "Builtin.Correctness", "Builtin.Completeness",
   * "Builtin.Helpfulness", "Builtin.LogicalCoherence", "Builtin.Faithfulness",
   * "Builtin.Harmfulness", "Builtin.Stereotyping", "Builtin.Refusal". For automated model
   * evaluation jobs, valid values are "Builtin.Accuracy", "Builtin.Robustness", and "Builti
   */
  metricNames: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationDatasetMetricConfigSchema: Schema<EvaluationDatasetMetricConfig> =
  s.object<EvaluationDatasetMetricConfig>(
    {
      taskType: taskTypeSchema,
      dataset: evaluationDatasetSchema,
      metricNames: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
