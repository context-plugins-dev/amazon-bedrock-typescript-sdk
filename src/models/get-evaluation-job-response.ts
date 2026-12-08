import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { applicationTypeSchema, type ApplicationType } from "./application-type.js";
import { evaluationConfigSchema, type EvaluationConfig } from "./evaluation-config.js";
import {
  evaluationInferenceConfigSchema,
  type EvaluationInferenceConfig,
} from "./evaluation-inference-config.js";
import {
  evaluationOutputDataConfigSchema,
  type EvaluationOutputDataConfig,
} from "./evaluation-output-data-config.js";
import { jobTypeSchema, type JobType } from "./job-type.js";
import {
  statusAmazonBedrockEvaluationJobsApiSchema,
  type StatusAmazonBedrockEvaluationJobsApi,
} from "./status-amazon-bedrock-evaluation-jobs-api.js";

export type GetEvaluationJobResponse = {
  /** The name for the evaluation job. */
  jobName: string;
  /** The current status of the evaluation job. */
  status: StatusAmazonBedrockEvaluationJobsApi;
  /** The Amazon Resource Name (ARN) of the evaluation job. */
  jobArn: string;
  /** The description of the evaluation job. */
  jobDescription?: string;
  /** The Amazon Resource Name (ARN) of the IAM service role used in the evaluation job. */
  roleArn: string;
  /**
   * The Amazon Resource Name (ARN) of the customer managed encryption key specified when the
   * evaluation job was created.
   */
  customerEncryptionKeyId?: string;
  /** Specifies whether the evaluation job is automated or human-based. */
  jobType: JobType;
  /**
   * Specifies whether the evaluation job is for evaluating a model or evaluating a knowledge base
   * (retrieval and response generation).
   */
  applicationType?: ApplicationType;
  /** Exactly one member is set. */
  evaluationConfig: EvaluationConfig;
  /** Exactly one member is set. */
  inferenceConfig: EvaluationInferenceConfig;
  outputDataConfig: EvaluationOutputDataConfig;
  /** The time the evaluation job was created. */
  creationTime: Date;
  /** The time the evaluation job was last modified. */
  lastModifiedTime?: Date;
  /** A list of strings that specify why the evaluation job failed to create. */
  failureMessages?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEvaluationJobResponseSchema: Schema<GetEvaluationJobResponse> =
  s.object<GetEvaluationJobResponse>(
    {
      jobName: s.string(),
      status: statusAmazonBedrockEvaluationJobsApiSchema,
      jobArn: s.string(),
      jobDescription: s.optional(s.string()),
      roleArn: s.string(),
      customerEncryptionKeyId: s.optional(s.string()),
      jobType: jobTypeSchema,
      applicationType: s.optional(s.lazy(() => applicationTypeSchema)),
      evaluationConfig: evaluationConfigSchema,
      inferenceConfig: evaluationInferenceConfigSchema,
      outputDataConfig: evaluationOutputDataConfigSchema,
      creationTime: s.dateTime(),
      lastModifiedTime: s.optional(s.dateTime()),
      failureMessages: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
