import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  marketplaceModelEndpointSchema,
  type MarketplaceModelEndpoint,
} from "./marketplace-model-endpoint.js";

export type CreateMarketplaceModelEndpointResponse = {
  marketplaceModelEndpoint: MarketplaceModelEndpoint;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createMarketplaceModelEndpointResponseSchema: Schema<CreateMarketplaceModelEndpointResponse> =
  s.object<CreateMarketplaceModelEndpointResponse>(
    {
      marketplaceModelEndpoint: marketplaceModelEndpointSchema,
    },
    { additionalProperties: s.json() },
  );
