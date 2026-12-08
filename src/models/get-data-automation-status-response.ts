import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockDataAutomationRuntimeOutputConfigurationSchema,
  type BedrockDataAutomationRuntimeOutputConfiguration,
} from "./bedrock-data-automation-runtime-output-configuration.js";
import { statusCreatedSchema, type StatusCreated } from "./status-created.js";

export type GetDataAutomationStatusResponse = {
  /** Job Status. */
  status?: StatusCreated;
  /** Error Type. */
  errorType?: string;
  /** Error Message. */
  errorMessage?: string;
  outputConfiguration?: BedrockDataAutomationRuntimeOutputConfiguration;
  /** Job Submission time. */
  jobSubmissionTime?: string;
  /** Job completion time. */
  jobCompletionTime?: string;
  /** Job duration in seconds. */
  jobDurationInSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDataAutomationStatusResponseSchema: Schema<GetDataAutomationStatusResponse> =
  s.object<GetDataAutomationStatusResponse>(
    {
      status: s.optional(s.lazy(() => statusCreatedSchema)),
      errorType: s.optional(s.string()),
      errorMessage: s.optional(s.string()),
      outputConfiguration: s.optional(s.lazy(() => bedrockDataAutomationRuntimeOutputConfigurationSchema)),
      jobSubmissionTime: s.optional(s.string()),
      jobCompletionTime: s.optional(s.string()),
      jobDurationInSeconds: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
