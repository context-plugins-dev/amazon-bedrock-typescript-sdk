import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The network mode for the code interpreter. This field specifies how the code interpreter connects
 * to the network.
 */
export const NetworkModeAmazonBedrockCodeInterpretersApi = {
  Public: "PUBLIC",
  Sandbox: "SANDBOX",
  Vpc: "VPC",
} as const;
export type NetworkModeAmazonBedrockCodeInterpretersApi =
  | (typeof NetworkModeAmazonBedrockCodeInterpretersApi)[keyof typeof NetworkModeAmazonBedrockCodeInterpretersApi]
  | (string & {});

export const networkModeAmazonBedrockCodeInterpretersApiSchema: EnumSchema<NetworkModeAmazonBedrockCodeInterpretersApi> =
  s.enumOf<NetworkModeAmazonBedrockCodeInterpretersApi>(NetworkModeAmazonBedrockCodeInterpretersApi);
