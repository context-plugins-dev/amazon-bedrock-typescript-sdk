import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusMarketplaceModelEndpointSummarySchema,
  type StatusMarketplaceModelEndpointSummary,
} from "./status-marketplace-model-endpoint-summary.js";

export type MarketplaceModelEndpointSummary = {
  /** The Amazon Resource Name (ARN) of the endpoint. */
  endpointArn: string;
  /** The ARN of the model from Amazon Bedrock Marketplace that is deployed on this endpoint. */
  modelSourceIdentifier: string;
  /** The overall status of the endpoint in Amazon Bedrock Marketplace. */
  status?: StatusMarketplaceModelEndpointSummary;
  /** Additional information about the overall status, if available. */
  statusMessage?: string;
  /** The timestamp when the endpoint was created. */
  createdAt: Date;
  /** The timestamp when the endpoint was last updated. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const marketplaceModelEndpointSummarySchema: Schema<MarketplaceModelEndpointSummary> =
  s.object<MarketplaceModelEndpointSummary>(
    {
      endpointArn: s.string(),
      modelSourceIdentifier: s.string(),
      status: s.optional(s.lazy(() => statusMarketplaceModelEndpointSummarySchema)),
      statusMessage: s.optional(s.string()),
      createdAt: s.dateTime(),
      updatedAt: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
