import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { customizationConfigSchema, type CustomizationConfig } from "./customization-config.js";
import {
  customizationTypeModelCustomizationJobsRequestSchema,
  type CustomizationTypeModelCustomizationJobsRequest,
} from "./customization-type-model-customization-jobs-request.js";
import { outputDataConfigSchema, type OutputDataConfig } from "./output-data-config.js";
import { tagSchema, type Tag } from "./tag.js";
import { trainingDataConfigSchema, type TrainingDataConfig } from "./training-data-config.js";
import { validationDataConfigSchema, type ValidationDataConfig } from "./validation-data-config.js";
import { vpcConfigSchema, type VpcConfig } from "./vpc-config.js";

export type ModelCustomizationJobsRequest = {
  /** A name for the fine-tuning job. */
  jobName: string;
  /** A name for the resulting custom model. */
  customModelName: string;
  /**
   * The Amazon Resource Name (ARN) of an IAM service role that Amazon Bedrock can assume to perform
   * tasks on your behalf. For example, during model training, Amazon Bedrock needs your permission
   * to read input data from an S3 bucket, write model artifacts to an S3 bucket. To pass this role
   * to Amazon Bedrock, the caller of this API must have the iam:PassRole permission.
   */
  roleArn: string;
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If this token matches a previous request, Amazon Bedrock ignores the request, but does
   * not return an error. For more information, see Ensuring idempotency.
   */
  clientRequestToken?: string;
  /** Name of the base model. */
  baseModelIdentifier: string;
  /** The customization type. */
  customizationType?: CustomizationTypeModelCustomizationJobsRequest;
  /** The custom model is encrypted at rest using this key. */
  customModelKmsKeyId?: string;
  /** Tags to attach to the job. */
  jobTags?: Tag[];
  /** Tags to attach to the resulting custom model. */
  customModelTags?: Tag[];
  trainingDataConfig: TrainingDataConfig;
  validationDataConfig?: ValidationDataConfig;
  outputDataConfig: OutputDataConfig;
  /**
   * Parameters related to tuning the model. For details on the format for different models, see
   * Custom model hyperparameters.
   */
  hyperParameters?: Record<string, string>;
  vpcConfig?: VpcConfig;
  /** Exactly one member is set. */
  customizationConfig?: CustomizationConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modelCustomizationJobsRequestSchema: Schema<ModelCustomizationJobsRequest> =
  s.object<ModelCustomizationJobsRequest>(
    {
      jobName: s.string(),
      customModelName: s.string(),
      roleArn: s.string(),
      clientRequestToken: s.optional(s.string()),
      baseModelIdentifier: s.string(),
      customizationType: s.optional(s.lazy(() => customizationTypeModelCustomizationJobsRequestSchema)),
      customModelKmsKeyId: s.optional(s.string()),
      jobTags: s.optional(s.array(s.lazy(() => tagSchema))),
      customModelTags: s.optional(s.array(s.lazy(() => tagSchema))),
      trainingDataConfig: trainingDataConfigSchema,
      validationDataConfig: s.optional(s.lazy(() => validationDataConfigSchema)),
      outputDataConfig: outputDataConfigSchema,
      hyperParameters: s.optional(s.record(s.string(), s.string())),
      vpcConfig: s.optional(s.lazy(() => vpcConfigSchema)),
      customizationConfig: s.optional(s.lazy(() => customizationConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
