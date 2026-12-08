import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentcoreControlVpcConfigSchema,
  type BedrockAgentcoreControlVpcConfig,
} from "./bedrock-agentcore-control-vpc-config.js";
import {
  networkModeAmazonBedrockCodeInterpretersApiSchema,
  type NetworkModeAmazonBedrockCodeInterpretersApi,
} from "./network-mode-amazon-bedrock-code-interpreters-api.js";

export type CodeInterpreterNetworkConfiguration = {
  /**
   * The network mode for the code interpreter. This field specifies how the code interpreter
   * connects to the network.
   */
  networkMode: NetworkModeAmazonBedrockCodeInterpretersApi;
  vpcConfig?: BedrockAgentcoreControlVpcConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codeInterpreterNetworkConfigurationSchema: Schema<CodeInterpreterNetworkConfiguration> =
  s.object<CodeInterpreterNetworkConfiguration>(
    {
      networkMode: networkModeAmazonBedrockCodeInterpretersApiSchema,
      vpcConfig: s.optional(s.lazy(() => bedrockAgentcoreControlVpcConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
