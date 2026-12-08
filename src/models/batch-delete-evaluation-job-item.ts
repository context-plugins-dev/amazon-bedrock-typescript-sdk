import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  jobStatusAmazonBedrockEvaluationJobsApiSchema,
  type JobStatusAmazonBedrockEvaluationJobsApi,
} from "./job-status-amazon-bedrock-evaluation-jobs-api.js";

export type BatchDeleteEvaluationJobItem = {
  /** The Amazon Resource Name (ARN) of the evaluation job for deletion. */
  jobIdentifier: string;
  /** The status of the evaluation job for deletion. */
  jobStatus: JobStatusAmazonBedrockEvaluationJobsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDeleteEvaluationJobItemSchema: Schema<BatchDeleteEvaluationJobItem> =
  s.object<BatchDeleteEvaluationJobItem>(
    {
      jobIdentifier: s.string(),
      jobStatus: jobStatusAmazonBedrockEvaluationJobsApiSchema,
    },
    { additionalProperties: s.json() },
  );
