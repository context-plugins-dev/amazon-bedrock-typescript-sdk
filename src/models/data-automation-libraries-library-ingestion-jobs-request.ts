import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockDataAutomationTagSchema,
  type BedrockDataAutomationTag,
} from "./bedrock-data-automation-tag.js";
import { inputConfigurationSchema, type InputConfiguration } from "./input-configuration.js";
import {
  notificationConfigurationSchema,
  type NotificationConfiguration,
} from "./notification-configuration.js";
import {
  operationTypeDataAutomationLibrariesLibraryIngestionJobsRequestSchema,
  type OperationTypeDataAutomationLibrariesLibraryIngestionJobsRequest,
} from "./operation-type-data-automation-libraries-library-ingestion-jobs-request.js";
import { outputConfigurationSchema, type OutputConfiguration } from "./output-configuration.js";

export type DataAutomationLibrariesLibraryIngestionJobsRequest = {
  /** Idempotency token */
  clientToken?: string;
  inputConfiguration: InputConfiguration;
  /**
   * The entity type for which DataAutomationLibraryIngestionJob is being run
   *
   * @default "VOCABULARY"
   */
  entityType?: "VOCABULARY";
  /** The operation to be performed by DataAutomationLibraryIngestionJob */
  operationType: OperationTypeDataAutomationLibrariesLibraryIngestionJobsRequest;
  outputConfiguration: OutputConfiguration;
  notificationConfiguration?: NotificationConfiguration;
  /** List of tags */
  tags?: BedrockDataAutomationTag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataAutomationLibrariesLibraryIngestionJobsRequestSchema: Schema<DataAutomationLibrariesLibraryIngestionJobsRequest> =
  s.object<DataAutomationLibrariesLibraryIngestionJobsRequest>(
    {
      clientToken: s.optional(s.string()),
      inputConfiguration: inputConfigurationSchema,
      entityType: s.defaulted(s.literal("VOCABULARY"), "VOCABULARY"),
      operationType: operationTypeDataAutomationLibrariesLibraryIngestionJobsRequestSchema,
      outputConfiguration: outputConfigurationSchema,
      notificationConfiguration: s.optional(s.lazy(() => notificationConfigurationSchema)),
      tags: s.optional(s.array(s.lazy(() => bedrockDataAutomationTagSchema))),
    },
    { additionalProperties: s.json() },
  );
