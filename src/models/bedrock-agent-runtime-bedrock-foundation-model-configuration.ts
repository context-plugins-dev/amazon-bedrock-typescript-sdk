import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockFoundationModelModelConfigurationSchema,
  type BedrockFoundationModelModelConfiguration,
} from "./bedrock-foundation-model-model-configuration.js";

export type BedrockAgentRuntimeBedrockFoundationModelConfiguration = {
  modelConfiguration: BedrockFoundationModelModelConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRuntimeBedrockFoundationModelConfigurationSchema: Schema<BedrockAgentRuntimeBedrockFoundationModelConfiguration> =
  s.object<BedrockAgentRuntimeBedrockFoundationModelConfiguration>(
    {
      modelConfiguration: bedrockFoundationModelModelConfigurationSchema,
    },
    { additionalProperties: s.json() },
  );
