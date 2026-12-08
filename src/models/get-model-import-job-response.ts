import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modelDataSourceSchema, type ModelDataSource } from "./model-data-source.js";
import {
  statusAmazonBedrockModelImportJobsApiSchema,
  type StatusAmazonBedrockModelImportJobsApi,
} from "./status-amazon-bedrock-model-import-jobs-api.js";
import { vpcConfigSchema, type VpcConfig } from "./vpc-config.js";

export type GetModelImportJobResponse = {
  /** The Amazon Resource Name (ARN) of the import job. */
  jobArn?: string;
  /** The name of the import job. */
  jobName?: string;
  /** The name of the imported model. */
  importedModelName?: string;
  /** The Amazon Resource Name (ARN) of the imported model. */
  importedModelArn?: string;
  /** The Amazon Resource Name (ARN) of the IAM role associated with this job. */
  roleArn?: string;
  /** Exactly one member is set. */
  modelDataSource?: ModelDataSource;
  /**
   * The status of the job. A successful job transitions from in-progress to completed when the
   * imported model is ready to use. If the job failed, the failure message contains information
   * about why the job failed.
   */
  status?: StatusAmazonBedrockModelImportJobsApi;
  /** Information about why the import job failed. */
  failureMessage?: string;
  /** The time the resource was created. */
  creationTime?: Date;
  /** Time the resource was last modified. */
  lastModifiedTime?: Date;
  /** Time that the resource transitioned to terminal state. */
  endTime?: Date;
  vpcConfig?: VpcConfig;
  /** The imported model is encrypted at rest using this key. */
  importedModelKmsKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getModelImportJobResponseSchema: Schema<GetModelImportJobResponse> =
  s.object<GetModelImportJobResponse>(
    {
      jobArn: s.optional(s.string()),
      jobName: s.optional(s.string()),
      importedModelName: s.optional(s.string()),
      importedModelArn: s.optional(s.string()),
      roleArn: s.optional(s.string()),
      modelDataSource: s.optional(s.lazy(() => modelDataSourceSchema)),
      status: s.optional(s.lazy(() => statusAmazonBedrockModelImportJobsApiSchema)),
      failureMessage: s.optional(s.string()),
      creationTime: s.optional(s.dateTime()),
      lastModifiedTime: s.optional(s.dateTime()),
      endTime: s.optional(s.dateTime()),
      vpcConfig: s.optional(s.lazy(() => vpcConfigSchema)),
      importedModelKmsKeyArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
