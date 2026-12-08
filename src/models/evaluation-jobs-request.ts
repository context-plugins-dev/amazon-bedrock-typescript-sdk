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
import { tagSchema, type Tag } from "./tag.js";

export type EvaluationJobsRequest = {
  /**
   * A name for the evaluation job. Names must unique with your Amazon Web Services account, and
   * your account's Amazon Web Services region.
   */
  jobName: string;
  /** A description of the evaluation job. */
  jobDescription?: string;
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If this token matches a previous request, Amazon Bedrock ignores the request, but does
   * not return an error. For more information, see Ensuring idempotency.
   */
  clientRequestToken?: string;
  /**
   * The Amazon Resource Name (ARN) of an IAM service role that Amazon Bedrock can assume to perform
   * tasks on your behalf. To learn more about the required permissions, see Required permissions
   * for model evaluations.
   */
  roleArn: string;
  /**
   * Specify your customer managed encryption key Amazon Resource Name (ARN) that will be used to
   * encrypt your evaluation job.
   */
  customerEncryptionKeyId?: string;
  /** Tags to attach to the model evaluation job. */
  jobTags?: Tag[];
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationJobsRequestSchema: Schema<EvaluationJobsRequest> = s.object<EvaluationJobsRequest>(
  {
    jobName: s.string(),
    jobDescription: s.optional(s.string()),
    clientRequestToken: s.optional(s.string()),
    roleArn: s.string(),
    customerEncryptionKeyId: s.optional(s.string()),
    jobTags: s.optional(s.array(s.lazy(() => tagSchema))),
    applicationType: s.optional(s.lazy(() => applicationTypeSchema)),
    evaluationConfig: evaluationConfigSchema,
    inferenceConfig: evaluationInferenceConfigSchema,
    outputDataConfig: evaluationOutputDataConfigSchema,
  },
  { additionalProperties: s.json() },
);
