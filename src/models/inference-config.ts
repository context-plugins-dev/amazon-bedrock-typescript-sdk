import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentRuntimeTextInferenceConfigSchema,
  type BedrockAgentRuntimeTextInferenceConfig,
} from "./bedrock-agent-runtime-text-inference-config.js";

export type InferenceConfig = {
  textInferenceConfig?: BedrockAgentRuntimeTextInferenceConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inferenceConfigSchema: Schema<InferenceConfig> = s.object<InferenceConfig>(
  {
    textInferenceConfig: s.optional(s.lazy(() => bedrockAgentRuntimeTextInferenceConfigSchema)),
  },
  { additionalProperties: s.json() },
);
