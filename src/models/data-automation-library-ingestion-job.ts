import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  jobStatusAmazonBedrockLibraryIngestionJobsApiSchema,
  type JobStatusAmazonBedrockLibraryIngestionJobsApi,
} from "./job-status-amazon-bedrock-library-ingestion-jobs-api.js";
import { operationTypeSchema, type OperationType } from "./operation-type.js";
import { outputConfigurationSchema, type OutputConfiguration } from "./output-configuration.js";

export type DataAutomationLibraryIngestionJob = {
  /** ARN of the DataAutomationLibraryIngestionJob */
  jobArn: string;
  /** Timestamp when the DataAutomationLibraryIngestionJob was created */
  creationTime: Date;
  /** The entity type associated with DataAutomationLibraryIngestionJob @default "VOCABULARY" */
  entityType?: "VOCABULARY";
  /** The operation associated with DataAutomationLibraryIngestionJob */
  operationType: OperationType;
  /** The status of the DataAutomationLibraryIngestionJob */
  jobStatus: JobStatusAmazonBedrockLibraryIngestionJobsApi;
  outputConfiguration: OutputConfiguration;
  /** Timestamp when the DataAutomationLibraryIngestionJob was completed */
  completionTime?: Date;
  /** Error message */
  errorMessage?: string;
  /** Error type */
  errorType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataAutomationLibraryIngestionJobSchema: Schema<DataAutomationLibraryIngestionJob> =
  s.object<DataAutomationLibraryIngestionJob>(
    {
      jobArn: s.string(),
      creationTime: s.dateTime(),
      entityType: s.defaulted(s.literal("VOCABULARY"), "VOCABULARY"),
      operationType: operationTypeSchema,
      jobStatus: jobStatusAmazonBedrockLibraryIngestionJobsApiSchema,
      outputConfiguration: outputConfigurationSchema,
      completionTime: s.optional(s.dateTime()),
      errorMessage: s.optional(s.string()),
      errorType: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
