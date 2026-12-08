import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inferenceConfigurationSchema, type InferenceConfiguration } from "./inference-configuration.js";

export type ModelConfiguration = {
  /**
   * The model to use for optimization. The value depends on the resource that you use: If you use a
   * base model, specify the model ID or its ARN. For a list of model IDs, see Models at a glance in
   * the Amazon Bedrock User Guide. If you use a cross-Region (system-defined) inference profile,
   * specify the inference profile ID or its ARN. For a list of inference profile IDs, see Supported
   * Regions and models for inference profiles in the Amazon Bedrock User Guide. If you use an
   * application inference profile, specify its full ARN, including the account ID and Region.
   */
  modelId: string;
  inferenceConfig?: InferenceConfiguration;
  /**
   * Additional model request fields. Use this to pass model-specific parameters that are not
   * included in the standard inference configuration.
   */
  additionalModelRequestFields?: Record<string, Record<string, unknown>>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modelConfigurationSchema: Schema<ModelConfiguration> = s.object<ModelConfiguration>(
  {
    modelId: s.string(),
    inferenceConfig: s.optional(s.lazy(() => inferenceConfigurationSchema)),
    additionalModelRequestFields: s.optional(s.record(s.string(), s.record(s.string(), s.unknown()))),
  },
  { additionalProperties: s.json() },
);
