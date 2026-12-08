import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { customizationConfigSchema, type CustomizationConfig } from "./customization-config.js";
import {
  customizationTypeGetCustomModelResponseSchema,
  type CustomizationTypeGetCustomModelResponse,
} from "./customization-type-get-custom-model-response.js";
import { outputDataConfigSchema, type OutputDataConfig } from "./output-data-config.js";
import { statusDetailsSchema, type StatusDetails } from "./status-details.js";
import {
  statusGetModelCustomizationJobResponseSchema,
  type StatusGetModelCustomizationJobResponse,
} from "./status-get-model-customization-job-response.js";
import { trainingDataConfigSchema, type TrainingDataConfig } from "./training-data-config.js";
import { trainingMetricsSchema, type TrainingMetrics } from "./training-metrics.js";
import { validationDataConfigSchema, type ValidationDataConfig } from "./validation-data-config.js";
import { validatorMetricSchema, type ValidatorMetric } from "./validator-metric.js";
import { vpcConfigSchema, type VpcConfig } from "./vpc-config.js";

export type GetModelCustomizationJobResponse = {
  /** The Amazon Resource Name (ARN) of the customization job. */
  jobArn: string;
  /** The name of the customization job. */
  jobName: string;
  /** The name of the output model. */
  outputModelName: string;
  /** The Amazon Resource Name (ARN) of the output model. */
  outputModelArn?: string;
  /** The token that you specified in the CreateCustomizationJob request. */
  clientRequestToken?: string;
  /** The Amazon Resource Name (ARN) of the IAM role. */
  roleArn: string;
  /**
   * The status of the job. A successful job transitions from in-progress to completed when the
   * output model is ready to use. If the job failed, the failure message contains information about
   * why the job failed.
   */
  status?: StatusGetModelCustomizationJobResponse;
  statusDetails?: StatusDetails;
  /** Information about why the job failed. */
  failureMessage?: string;
  /** Time that the resource was created. */
  creationTime: Date;
  /** Time that the resource was last modified. */
  lastModifiedTime?: Date;
  /** Time that the resource transitioned to terminal state. */
  endTime?: Date;
  /** Amazon Resource Name (ARN) of the base model. */
  baseModelArn: string;
  /**
   * The hyperparameter values for the job. For details on the format for different models, see
   * Custom model hyperparameters.
   */
  hyperParameters?: Record<string, string>;
  trainingDataConfig: TrainingDataConfig;
  validationDataConfig: ValidationDataConfig;
  outputDataConfig: OutputDataConfig;
  /** The type of model customization. */
  customizationType?: CustomizationTypeGetCustomModelResponse;
  /** The custom model is encrypted at rest using this key. */
  outputModelKmsKeyArn?: string;
  trainingMetrics?: TrainingMetrics;
  /** The loss metric for each validator that you provided in the createjob request. */
  validationMetrics?: ValidatorMetric[];
  vpcConfig?: VpcConfig;
  /** Exactly one member is set. */
  customizationConfig?: CustomizationConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getModelCustomizationJobResponseSchema: Schema<GetModelCustomizationJobResponse> =
  s.object<GetModelCustomizationJobResponse>(
    {
      jobArn: s.string(),
      jobName: s.string(),
      outputModelName: s.string(),
      outputModelArn: s.optional(s.string()),
      clientRequestToken: s.optional(s.string()),
      roleArn: s.string(),
      status: s.optional(s.lazy(() => statusGetModelCustomizationJobResponseSchema)),
      statusDetails: s.optional(s.lazy(() => statusDetailsSchema)),
      failureMessage: s.optional(s.string()),
      creationTime: s.dateTime(),
      lastModifiedTime: s.optional(s.dateTime()),
      endTime: s.optional(s.dateTime()),
      baseModelArn: s.string(),
      hyperParameters: s.optional(s.record(s.string(), s.string())),
      trainingDataConfig: trainingDataConfigSchema,
      validationDataConfig: validationDataConfigSchema,
      outputDataConfig: outputDataConfigSchema,
      customizationType: s.optional(s.lazy(() => customizationTypeGetCustomModelResponseSchema)),
      outputModelKmsKeyArn: s.optional(s.string()),
      trainingMetrics: s.optional(s.lazy(() => trainingMetricsSchema)),
      validationMetrics: s.optional(s.array(s.lazy(() => validatorMetricSchema))),
      vpcConfig: s.optional(s.lazy(() => vpcConfigSchema)),
      customizationConfig: s.optional(s.lazy(() => customizationConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
