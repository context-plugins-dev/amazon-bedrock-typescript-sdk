import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  advancedPromptOptimizationInputConfigSchema,
  type AdvancedPromptOptimizationInputConfig,
} from "./advanced-prompt-optimization-input-config.js";
import {
  advancedPromptOptimizationOutputConfigSchema,
  type AdvancedPromptOptimizationOutputConfig,
} from "./advanced-prompt-optimization-output-config.js";
import {
  jobStatusGetAdvancedPromptOptimizationJobResponseSchema,
  type JobStatusGetAdvancedPromptOptimizationJobResponse,
} from "./job-status-get-advanced-prompt-optimization-job-response.js";
import { modelConfigurationSchema, type ModelConfiguration } from "./model-configuration.js";

export type GetAdvancedPromptOptimizationJobResponse = {
  /** The Amazon Resource Name (ARN) of the advanced prompt optimization job. */
  jobArn: string;
  /** The name of the advanced prompt optimization job. */
  jobName: string;
  /** The description of the advanced prompt optimization job. */
  jobDescription?: string;
  /** The status of the advanced prompt optimization job. */
  jobStatus: JobStatusGetAdvancedPromptOptimizationJobResponse;
  inputConfig: AdvancedPromptOptimizationInputConfig;
  outputConfig: AdvancedPromptOptimizationOutputConfig;
  /** The Amazon Resource Name (ARN) of the KMS key used to encrypt the output data. */
  encryptionKeyArn?: string;
  /** The time at which the advanced prompt optimization job was created. */
  creationTime: Date;
  /** The time at which the advanced prompt optimization job was last modified. */
  lastModifiedTime?: Date;
  /** If the job failed, a message describing the reason for the failure. */
  failureMessage?: string;
  /** The model configurations used in the optimization job. */
  modelConfigurations: ModelConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAdvancedPromptOptimizationJobResponseSchema: Schema<GetAdvancedPromptOptimizationJobResponse> =
  s.object<GetAdvancedPromptOptimizationJobResponse>(
    {
      jobArn: s.string(),
      jobName: s.string(),
      jobDescription: s.optional(s.string()),
      jobStatus: jobStatusGetAdvancedPromptOptimizationJobResponseSchema,
      inputConfig: advancedPromptOptimizationInputConfigSchema,
      outputConfig: advancedPromptOptimizationOutputConfigSchema,
      encryptionKeyArn: s.optional(s.string()),
      creationTime: s.dateTime(),
      lastModifiedTime: s.optional(s.dateTime()),
      failureMessage: s.optional(s.string()),
      modelConfigurations: s.array(s.lazy(() => modelConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
