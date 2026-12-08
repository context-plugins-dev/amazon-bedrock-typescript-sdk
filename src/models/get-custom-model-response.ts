import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { customizationConfigSchema, type CustomizationConfig } from "./customization-config.js";
import {
  customizationTypeGetCustomModelResponseSchema,
  type CustomizationTypeGetCustomModelResponse,
} from "./customization-type-get-custom-model-response.js";
import {
  modelStatusGetCustomModelResponseSchema,
  type ModelStatusGetCustomModelResponse,
} from "./model-status-get-custom-model-response.js";
import { outputDataConfigSchema, type OutputDataConfig } from "./output-data-config.js";
import { trainingDataConfigSchema, type TrainingDataConfig } from "./training-data-config.js";
import { trainingMetricsSchema, type TrainingMetrics } from "./training-metrics.js";
import { validationDataConfigSchema, type ValidationDataConfig } from "./validation-data-config.js";
import { validatorMetricSchema, type ValidatorMetric } from "./validator-metric.js";

export type GetCustomModelResponse = {
  /** Amazon Resource Name (ARN) associated with this model. */
  modelArn: string;
  /** Model name associated with this model. */
  modelName: string;
  /** Job name associated with this model. */
  jobName?: string;
  /**
   * Job Amazon Resource Name (ARN) associated with this model. For models that you create with the
   * CreateCustomModel API operation, this is NULL.
   */
  jobArn?: string;
  /** Amazon Resource Name (ARN) of the base model. */
  baseModelArn?: string;
  /** The type of model customization. */
  customizationType?: CustomizationTypeGetCustomModelResponse;
  /** The custom model is encrypted at rest using this key. */
  modelKmsKeyArn?: string;
  /**
   * Hyperparameter values associated with this model. For details on the format for different
   * models, see Custom model hyperparameters.
   */
  hyperParameters?: Record<string, string>;
  trainingDataConfig?: TrainingDataConfig;
  validationDataConfig?: ValidationDataConfig;
  outputDataConfig?: OutputDataConfig;
  trainingMetrics?: TrainingMetrics;
  /** The validation metrics from the job creation. */
  validationMetrics?: ValidatorMetric[];
  /** Creation time of the model. */
  creationTime: Date;
  /** Exactly one member is set. */
  customizationConfig?: CustomizationConfig;
  /**
   * The current status of the custom model. Possible values include: Creating - The model is being
   * created and validated. Active - The model has been successfully created and is ready for use.
   * Failed - The model creation process failed. Check the failureMessage field for details.
   */
  modelStatus?: ModelStatusGetCustomModelResponse;
  /**
   * A failure message for any issues that occurred when creating the custom model. This is included
   * for only a failed CreateCustomModel operation.
   */
  failureMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCustomModelResponseSchema: Schema<GetCustomModelResponse> = s.object<GetCustomModelResponse>(
  {
    modelArn: s.string(),
    modelName: s.string(),
    jobName: s.optional(s.string()),
    jobArn: s.optional(s.string()),
    baseModelArn: s.optional(s.string()),
    customizationType: s.optional(s.lazy(() => customizationTypeGetCustomModelResponseSchema)),
    modelKmsKeyArn: s.optional(s.string()),
    hyperParameters: s.optional(s.record(s.string(), s.string())),
    trainingDataConfig: s.optional(s.lazy(() => trainingDataConfigSchema)),
    validationDataConfig: s.optional(s.lazy(() => validationDataConfigSchema)),
    outputDataConfig: s.optional(s.lazy(() => outputDataConfigSchema)),
    trainingMetrics: s.optional(s.lazy(() => trainingMetricsSchema)),
    validationMetrics: s.optional(s.array(s.lazy(() => validatorMetricSchema))),
    creationTime: s.dateTime(),
    customizationConfig: s.optional(s.lazy(() => customizationConfigSchema)),
    modelStatus: s.optional(s.lazy(() => modelStatusGetCustomModelResponseSchema)),
    failureMessage: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
