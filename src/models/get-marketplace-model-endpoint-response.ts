import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  marketplaceModelEndpointSchema,
  type MarketplaceModelEndpoint,
} from "./marketplace-model-endpoint.js";

export type GetMarketplaceModelEndpointResponse = {
  marketplaceModelEndpoint?: MarketplaceModelEndpoint;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getMarketplaceModelEndpointResponseSchema: Schema<GetMarketplaceModelEndpointResponse> =
  s.object<GetMarketplaceModelEndpointResponse>(
    {
      marketplaceModelEndpoint: s.optional(s.lazy(() => marketplaceModelEndpointSchema)),
    },
    { additionalProperties: s.json() },
  );
