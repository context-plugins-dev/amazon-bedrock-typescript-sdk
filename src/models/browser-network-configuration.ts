import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentcoreControlVpcConfigSchema,
  type BedrockAgentcoreControlVpcConfig,
} from "./bedrock-agentcore-control-vpc-config.js";
import { networkModeSchema, type NetworkMode } from "./network-mode.js";

export type BrowserNetworkConfiguration = {
  /**
   * The network mode for the browser. This field specifies how the browser connects to the network.
   */
  networkMode: NetworkMode;
  vpcConfig?: BedrockAgentcoreControlVpcConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const browserNetworkConfigurationSchema: Schema<BrowserNetworkConfiguration> =
  s.object<BrowserNetworkConfiguration>(
    {
      networkMode: networkModeSchema,
      vpcConfig: s.optional(s.lazy(() => bedrockAgentcoreControlVpcConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
