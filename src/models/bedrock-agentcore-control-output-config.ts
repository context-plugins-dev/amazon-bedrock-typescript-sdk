import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentcoreControlCloudWatchOutputConfigSchema,
  type BedrockAgentcoreControlCloudWatchOutputConfig,
} from "./bedrock-agentcore-control-cloud-watch-output-config.js";

export type BedrockAgentcoreControlOutputConfig = {
  cloudWatchConfig: BedrockAgentcoreControlCloudWatchOutputConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentcoreControlOutputConfigSchema: Schema<BedrockAgentcoreControlOutputConfig> =
  s.object<BedrockAgentcoreControlOutputConfig>(
    {
      cloudWatchConfig: bedrockAgentcoreControlCloudWatchOutputConfigSchema,
    },
    { additionalProperties: s.json() },
  );
