import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The overall status of the endpoint in Amazon Bedrock Marketplace (e.g., ACTIVE, INACTIVE). */
export const StatusAmazonBedrockMarketplaceModelApi = {
  Registered: "REGISTERED",
  IncompatibleEndpoint: "INCOMPATIBLE_ENDPOINT",
} as const;
export type StatusAmazonBedrockMarketplaceModelApi =
  | (typeof StatusAmazonBedrockMarketplaceModelApi)[keyof typeof StatusAmazonBedrockMarketplaceModelApi]
  | (string & {});

export const statusAmazonBedrockMarketplaceModelApiSchema: EnumSchema<StatusAmazonBedrockMarketplaceModelApi> =
  s.enumOf<StatusAmazonBedrockMarketplaceModelApi>(StatusAmazonBedrockMarketplaceModelApi);
