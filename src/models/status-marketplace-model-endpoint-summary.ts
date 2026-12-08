import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The overall status of the endpoint in Amazon Bedrock Marketplace. */
export const StatusMarketplaceModelEndpointSummary = {
  Registered: "REGISTERED",
  IncompatibleEndpoint: "INCOMPATIBLE_ENDPOINT",
} as const;
export type StatusMarketplaceModelEndpointSummary =
  | (typeof StatusMarketplaceModelEndpointSummary)[keyof typeof StatusMarketplaceModelEndpointSummary]
  | (string & {});

export const statusMarketplaceModelEndpointSummarySchema: EnumSchema<StatusMarketplaceModelEndpointSummary> =
  s.enumOf<StatusMarketplaceModelEndpointSummary>(StatusMarketplaceModelEndpointSummary);
