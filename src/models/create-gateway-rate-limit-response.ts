import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { limitEntrySchema, type LimitEntry } from "./limit-entry.js";
import {
  statusAmazonBedrockRateLimitsApiSchema,
  type StatusAmazonBedrockRateLimitsApi,
} from "./status-amazon-bedrock-rate-limits-api.js";

export type CreateGatewayRateLimitResponse = {
  /** The unique identifier of the created rate limit. */
  rateLimitId: string;
  /** The unique identifier of the gateway. */
  gatewayIdentifier: string;
  /** The human-readable description of the rate limit. */
  description?: string;
  /** The ordered list of dimension key names that define the scope of this rate limit. */
  dimensionKeys: string[];
  /** The list of rule entries that map dimension values to rate configurations. */
  entries: LimitEntry[];
  /** The current status of the rate limit. */
  status: StatusAmazonBedrockRateLimitsApi;
  /** The timestamp when the rate limit was created. */
  createdAt: Date;
  /** The timestamp when the rate limit was last updated. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createGatewayRateLimitResponseSchema: Schema<CreateGatewayRateLimitResponse> =
  s.object<CreateGatewayRateLimitResponse>(
    {
      rateLimitId: s.string(),
      gatewayIdentifier: s.string(),
      description: s.optional(s.string()),
      dimensionKeys: s.array(s.string()),
      entries: s.array(s.lazy(() => limitEntrySchema)),
      status: statusAmazonBedrockRateLimitsApiSchema,
      createdAt: s.dateTime(),
      updatedAt: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
