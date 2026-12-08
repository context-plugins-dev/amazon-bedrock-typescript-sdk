import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentcoreControlInferenceConfigurationSchema,
  type BedrockAgentcoreControlInferenceConfiguration,
} from "./bedrock-agentcore-control-inference-configuration.js";

export type BedrockEvaluatorModelConfig = {
  /**
   * The identifier of the Amazon Bedrock model to use for evaluation. Must be a supported
   * foundation model available in your region.
   */
  modelId: string;
  inferenceConfig?: BedrockAgentcoreControlInferenceConfiguration;
  /**
   * Additional model-specific request fields to customize model behavior beyond the standard
   * inference configuration.
   */
  additionalModelRequestFields?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockEvaluatorModelConfigSchema: Schema<BedrockEvaluatorModelConfig> =
  s.object<BedrockEvaluatorModelConfig>(
    {
      modelId: s.string(),
      inferenceConfig: s.optional(s.lazy(() => bedrockAgentcoreControlInferenceConfigurationSchema)),
      additionalModelRequestFields: s.optional(s.record(s.string(), s.unknown())),
    },
    { additionalProperties: s.json() },
  );
