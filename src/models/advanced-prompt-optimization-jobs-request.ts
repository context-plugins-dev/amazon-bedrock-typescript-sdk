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
import { modelConfigurationSchema, type ModelConfiguration } from "./model-configuration.js";
import { tagSchema, type Tag } from "./tag.js";

export type AdvancedPromptOptimizationJobsRequest = {
  /** A name for the advanced prompt optimization job. */
  jobName: string;
  /** A description of the advanced prompt optimization job. */
  jobDescription?: string;
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If this token matches a previous request, Amazon Bedrock ignores the request but does not
   * return an error.
   */
  clientToken?: string;
  inputConfig: AdvancedPromptOptimizationInputConfig;
  outputConfig: AdvancedPromptOptimizationOutputConfig;
  /**
   * The Amazon Resource Name (ARN) of the KMS key used for encrypting the output data. If not
   * specified, the output is encrypted with an Amazon-owned KMS key.
   */
  encryptionKeyArn?: string;
  /** Tags to associate with the advanced prompt optimization job. */
  tags?: Tag[];
  /**
   * A list of model configurations specifying the target models for prompt optimization. You can
   * specify up to 5 models.
   */
  modelConfigurations: ModelConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const advancedPromptOptimizationJobsRequestSchema: Schema<AdvancedPromptOptimizationJobsRequest> =
  s.object<AdvancedPromptOptimizationJobsRequest>(
    {
      jobName: s.string(),
      jobDescription: s.optional(s.string()),
      clientToken: s.optional(s.string()),
      inputConfig: advancedPromptOptimizationInputConfigSchema,
      outputConfig: advancedPromptOptimizationOutputConfigSchema,
      encryptionKeyArn: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      modelConfigurations: s.array(s.lazy(() => modelConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
