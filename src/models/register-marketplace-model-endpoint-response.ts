import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  marketplaceModelEndpointAmazonBedrockOperationsApiSchema,
  type MarketplaceModelEndpointAmazonBedrockOperationsApi,
} from "./marketplace-model-endpoint-amazon-bedrock-operations-api.js";

export type RegisterMarketplaceModelEndpointResponse = {
  marketplaceModelEndpoint: MarketplaceModelEndpointAmazonBedrockOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registerMarketplaceModelEndpointResponseSchema: Schema<RegisterMarketplaceModelEndpointResponse> =
  s.object<RegisterMarketplaceModelEndpointResponse>(
    {
      marketplaceModelEndpoint: marketplaceModelEndpointAmazonBedrockOperationsApiSchema,
    },
    { additionalProperties: s.json() },
  );
