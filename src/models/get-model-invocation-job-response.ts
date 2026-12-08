import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  modelInvocationJobInputDataConfigSchema,
  type ModelInvocationJobInputDataConfig,
} from "./model-invocation-job-input-data-config.js";
import {
  modelInvocationJobOutputDataConfigSchema,
  type ModelInvocationJobOutputDataConfig,
} from "./model-invocation-job-output-data-config.js";
import { modelInvocationTypeSchema, type ModelInvocationType } from "./model-invocation-type.js";
import { statusSubmittedSchema, type StatusSubmitted } from "./status-submitted.js";
import { vpcConfigSchema, type VpcConfig } from "./vpc-config.js";

export type GetModelInvocationJobResponse = {
  /** The Amazon Resource Name (ARN) of the batch inference job. */
  jobArn: string;
  /** The name of the batch inference job. */
  jobName?: string;
  /** The unique identifier of the foundation model used for model inference. */
  modelId: string;
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If this token matches a previous request, Amazon Bedrock ignores the request, but does
   * not return an error. For more information, see Ensuring idempotency.
   */
  clientRequestToken?: string;
  /**
   * The Amazon Resource Name (ARN) of the service role with permissions to carry out and manage
   * batch inference. You can use the console to create a default service role or follow the steps
   * at Create a service role for batch inference.
   */
  roleArn: string;
  /**
   * The status of the batch inference job. The following statuses are possible: Submitted – This
   * job has been submitted to a queue for validation. Validating – This job is being validated for
   * the requirements described in Format and upload your batch inference data. The criteria include
   * the following: Your IAM service role has access to the Amazon S3 buckets containing your files.
   * Your files are .jsonl files and each individual record is a JSON object in the correct format.
   * Note that validation doesn't check if the modelInput value matches the request body for the
   * model. Your files fulfill the req
   */
  status?: StatusSubmitted;
  /**
   * If the batch inference job failed, this field contains a message describing why the job failed.
   */
  message?: string;
  /** The time at which the batch inference job was submitted. */
  submitTime: Date;
  /** The time at which the batch inference job was last modified. */
  lastModifiedTime?: Date;
  /** The time at which the batch inference job ended. */
  endTime?: Date;
  /** Exactly one member is set. */
  inputDataConfig: ModelInvocationJobInputDataConfig;
  /** Exactly one member is set. */
  outputDataConfig: ModelInvocationJobOutputDataConfig;
  vpcConfig?: VpcConfig;
  /** The number of hours after which batch inference job was set to time out. */
  timeoutDurationInHours?: number;
  /** The time at which the batch inference job times or timed out. */
  jobExpirationTime?: Date;
  /** The invocation endpoint for ModelInvocationJob */
  modelInvocationType?: ModelInvocationType;
  /** The total number of records in the batch inference job. */
  totalRecordCount?: number;
  /** The number of records that have been processed in the batch inference job. */
  processedRecordCount?: number;
  /** The number of records that were successfully processed in the batch inference job. */
  successRecordCount?: number;
  /** The number of records that failed to process in the batch inference job. */
  errorRecordCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getModelInvocationJobResponseSchema: Schema<GetModelInvocationJobResponse> =
  s.object<GetModelInvocationJobResponse>(
    {
      jobArn: s.string(),
      jobName: s.optional(s.string()),
      modelId: s.string(),
      clientRequestToken: s.optional(s.string()),
      roleArn: s.string(),
      status: s.optional(s.lazy(() => statusSubmittedSchema)),
      message: s.optional(s.string()),
      submitTime: s.dateTime(),
      lastModifiedTime: s.optional(s.dateTime()),
      endTime: s.optional(s.dateTime()),
      inputDataConfig: modelInvocationJobInputDataConfigSchema,
      outputDataConfig: modelInvocationJobOutputDataConfigSchema,
      vpcConfig: s.optional(s.lazy(() => vpcConfigSchema)),
      timeoutDurationInHours: s.optional(s.int()),
      jobExpirationTime: s.optional(s.dateTime()),
      modelInvocationType: s.optional(s.lazy(() => modelInvocationTypeSchema)),
      totalRecordCount: s.optional(s.int()),
      processedRecordCount: s.optional(s.int()),
      successRecordCount: s.optional(s.int()),
      errorRecordCount: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
