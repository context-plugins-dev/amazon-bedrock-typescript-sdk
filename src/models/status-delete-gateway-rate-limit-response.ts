import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the rate limit deletion. */
export const StatusDeleteGatewayRateLimitResponse = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Updating: "UPDATING",
  Deleting: "DELETING",
} as const;
export type StatusDeleteGatewayRateLimitResponse =
  | (typeof StatusDeleteGatewayRateLimitResponse)[keyof typeof StatusDeleteGatewayRateLimitResponse]
  | (string & {});

export const statusDeleteGatewayRateLimitResponseSchema: EnumSchema<StatusDeleteGatewayRateLimitResponse> =
  s.enumOf<StatusDeleteGatewayRateLimitResponse>(StatusDeleteGatewayRateLimitResponse);
