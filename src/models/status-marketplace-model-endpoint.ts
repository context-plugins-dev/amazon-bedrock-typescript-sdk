import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The overall status of the endpoint in Amazon Bedrock Marketplace (e.g., ACTIVE, INACTIVE). */
export const StatusMarketplaceModelEndpoint = {
  Registered: "REGISTERED",
  IncompatibleEndpoint: "INCOMPATIBLE_ENDPOINT",
} as const;
export type StatusMarketplaceModelEndpoint =
  | (typeof StatusMarketplaceModelEndpoint)[keyof typeof StatusMarketplaceModelEndpoint]
  | (string & {});

export const statusMarketplaceModelEndpointSchema: EnumSchema<StatusMarketplaceModelEndpoint> =
  s.enumOf<StatusMarketplaceModelEndpoint>(StatusMarketplaceModelEndpoint);
