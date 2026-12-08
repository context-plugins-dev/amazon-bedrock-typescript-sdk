import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The network mode for the AgentCore Runtime. */
export const NetworkModeAmazonBedrockHarnessesApi = {
  Public: "PUBLIC",
  Vpc: "VPC",
} as const;
export type NetworkModeAmazonBedrockHarnessesApi =
  | (typeof NetworkModeAmazonBedrockHarnessesApi)[keyof typeof NetworkModeAmazonBedrockHarnessesApi]
  | (string & {});

export const networkModeAmazonBedrockHarnessesApiSchema: EnumSchema<NetworkModeAmazonBedrockHarnessesApi> =
  s.enumOf<NetworkModeAmazonBedrockHarnessesApi>(NetworkModeAmazonBedrockHarnessesApi);
