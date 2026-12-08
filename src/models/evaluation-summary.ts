import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { applicationTypeSchema, type ApplicationType } from "./application-type.js";
import {
  evaluationInferenceConfigSummarySchema,
  type EvaluationInferenceConfigSummary,
} from "./evaluation-inference-config-summary.js";
import { evaluationTaskTypeSchema, type EvaluationTaskType } from "./evaluation-task-type.js";
import { jobTypeSchema, type JobType } from "./job-type.js";
import {
  statusAmazonBedrockEvaluationJobsApiSchema,
  type StatusAmazonBedrockEvaluationJobsApi,
} from "./status-amazon-bedrock-evaluation-jobs-api.js";

export type EvaluationSummary = {
  /** The Amazon Resource Name (ARN) of the evaluation job. */
  jobArn: string;
  /** The name for the evaluation job. */
  jobName: string;
  /** The current status of the evaluation job. */
  status: StatusAmazonBedrockEvaluationJobsApi;
  /** The time the evaluation job was created. */
  creationTime: Date;
  /** Specifies whether the evaluation job is automated or human-based. */
  jobType: JobType;
  /** The type of task for model evaluation. */
  evaluationTaskTypes: EvaluationTaskType[];
  /** The Amazon Resource Names (ARNs) of the model(s) used for the evaluation job. */
  modelIdentifiers?: string[];
  /**
   * The Amazon Resource Names (ARNs) of the knowledge base resources used for a knowledge base
   * evaluation job.
   */
  ragIdentifiers?: string[];
  /**
   * The Amazon Resource Names (ARNs) of the models used to compute the metrics for a knowledge base
   * evaluation job.
   */
  evaluatorModelIdentifiers?: string[];
  /**
   * The Amazon Resource Names (ARNs) of the models used to compute custom metrics in an Amazon
   * Bedrock evaluation job.
   */
  customMetricsEvaluatorModelIdentifiers?: string[];
  inferenceConfigSummary?: EvaluationInferenceConfigSummary;
  /**
   * Specifies whether the evaluation job is for evaluating a model or evaluating a knowledge base
   * (retrieval and response generation).
   */
  applicationType?: ApplicationType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationSummarySchema: Schema<EvaluationSummary> = s.object<EvaluationSummary>(
  {
    jobArn: s.string(),
    jobName: s.string(),
    status: statusAmazonBedrockEvaluationJobsApiSchema,
    creationTime: s.dateTime(),
    jobType: jobTypeSchema,
    evaluationTaskTypes: s.array(s.lazy(() => evaluationTaskTypeSchema)),
    modelIdentifiers: s.optional(s.array(s.string())),
    ragIdentifiers: s.optional(s.array(s.string())),
    evaluatorModelIdentifiers: s.optional(s.array(s.string())),
    customMetricsEvaluatorModelIdentifiers: s.optional(s.array(s.string())),
    inferenceConfigSummary: s.optional(s.lazy(() => evaluationInferenceConfigSummarySchema)),
    applicationType: s.optional(s.lazy(() => applicationTypeSchema)),
  },
  { additionalProperties: s.json() },
);
