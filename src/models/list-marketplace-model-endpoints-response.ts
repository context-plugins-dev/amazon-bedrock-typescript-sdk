import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  marketplaceModelEndpointSummarySchema,
  type MarketplaceModelEndpointSummary,
} from "./marketplace-model-endpoint-summary.js";

export type ListMarketplaceModelEndpointsResponse = {
  /** An array of endpoint summaries. */
  marketplaceModelEndpoints?: MarketplaceModelEndpointSummary[];
  /** The token for the next set of results. Use this token to get the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listMarketplaceModelEndpointsResponseSchema: Schema<ListMarketplaceModelEndpointsResponse> =
  s.object<ListMarketplaceModelEndpointsResponse>(
    {
      marketplaceModelEndpoints: s.optional(s.array(s.lazy(() => marketplaceModelEndpointSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
