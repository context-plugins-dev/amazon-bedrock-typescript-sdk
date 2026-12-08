import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentcoreControlVpcConfigSchema,
  type BedrockAgentcoreControlVpcConfig,
} from "./bedrock-agentcore-control-vpc-config.js";
import {
  networkModeAmazonBedrockHarnessesApiSchema,
  type NetworkModeAmazonBedrockHarnessesApi,
} from "./network-mode-amazon-bedrock-harnesses-api.js";

export type NetworkConfiguration = {
  /** The network mode for the AgentCore Runtime. */
  networkMode: NetworkModeAmazonBedrockHarnessesApi;
  networkModeConfig?: BedrockAgentcoreControlVpcConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkConfigurationSchema: Schema<NetworkConfiguration> = s.object<NetworkConfiguration>(
  {
    networkMode: networkModeAmazonBedrockHarnessesApiSchema,
    networkModeConfig: s.optional(s.lazy(() => bedrockAgentcoreControlVpcConfigSchema)),
  },
  { additionalProperties: s.json() },
);
