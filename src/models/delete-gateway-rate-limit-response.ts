import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusDeleteGatewayRateLimitResponseSchema,
  type StatusDeleteGatewayRateLimitResponse,
} from "./status-delete-gateway-rate-limit-response.js";

export type DeleteGatewayRateLimitResponse = {
  /** The unique identifier of the deleted rate limit. */
  rateLimitId: string;
  /** The current status of the rate limit deletion. */
  status: StatusDeleteGatewayRateLimitResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteGatewayRateLimitResponseSchema: Schema<DeleteGatewayRateLimitResponse> =
  s.object<DeleteGatewayRateLimitResponse>(
    {
      rateLimitId: s.string(),
      status: statusDeleteGatewayRateLimitResponseSchema,
    },
    { additionalProperties: s.json() },
  );
