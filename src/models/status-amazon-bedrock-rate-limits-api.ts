import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the rate limit. */
export const StatusAmazonBedrockRateLimitsApi = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Updating: "UPDATING",
  Deleting: "DELETING",
} as const;
export type StatusAmazonBedrockRateLimitsApi =
  | (typeof StatusAmazonBedrockRateLimitsApi)[keyof typeof StatusAmazonBedrockRateLimitsApi]
  | (string & {});

export const statusAmazonBedrockRateLimitsApiSchema: EnumSchema<StatusAmazonBedrockRateLimitsApi> =
  s.enumOf<StatusAmazonBedrockRateLimitsApi>(StatusAmazonBedrockRateLimitsApi);
