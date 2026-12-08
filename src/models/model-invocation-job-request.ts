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
import { tagSchema, type Tag } from "./tag.js";
import { vpcConfigSchema, type VpcConfig } from "./vpc-config.js";

export type ModelInvocationJobRequest = {
  /** A name to give the batch inference job. */
  jobName: string;
  /**
   * The Amazon Resource Name (ARN) of the service role with permissions to carry out and manage
   * batch inference. You can use the console to create a default service role or follow the steps
   * at Create a service role for batch inference.
   */
  roleArn: string;
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If this token matches a previous request, Amazon Bedrock ignores the request, but does
   * not return an error. For more information, see Ensuring idempotency.
   */
  clientRequestToken?: string;
  /** The unique identifier of the foundation model to use for the batch inference job. */
  modelId: string;
  /** Exactly one member is set. */
  inputDataConfig: ModelInvocationJobInputDataConfig;
  /** Exactly one member is set. */
  outputDataConfig: ModelInvocationJobOutputDataConfig;
  vpcConfig?: VpcConfig;
  /** The number of hours after which to force the batch inference job to time out. */
  timeoutDurationInHours?: number;
  /**
   * Any tags to associate with the batch inference job. For more information, see Tagging Amazon
   * Bedrock resources.
   */
  tags?: Tag[];
  /** The invocation endpoint for ModelInvocationJob */
  modelInvocationType?: ModelInvocationType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modelInvocationJobRequestSchema: Schema<ModelInvocationJobRequest> =
  s.object<ModelInvocationJobRequest>(
    {
      jobName: s.string(),
      roleArn: s.string(),
      clientRequestToken: s.optional(s.string()),
      modelId: s.string(),
      inputDataConfig: modelInvocationJobInputDataConfigSchema,
      outputDataConfig: modelInvocationJobOutputDataConfigSchema,
      vpcConfig: s.optional(s.lazy(() => vpcConfigSchema)),
      timeoutDurationInHours: s.optional(s.int()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      modelInvocationType: s.optional(s.lazy(() => modelInvocationTypeSchema)),
    },
    { additionalProperties: s.json() },
  );
