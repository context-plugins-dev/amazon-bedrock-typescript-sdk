import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { endpointConfigSchema, type EndpointConfig } from "./endpoint-config.js";

export type MarketplaceModelEndpointsRequestUpdateMarketplaceModelEndpoint = {
  /** Exactly one member is set. */
  endpointConfig: EndpointConfig;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * This token is listed as not required because Amazon Web Services SDKs automatically generate it
   * for you and set this parameter. If you're not using the Amazon Web Services SDK or the CLI, you
   * must provide this token or the action will fail.
   */
  clientRequestToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const marketplaceModelEndpointsRequestUpdateMarketplaceModelEndpointSchema: Schema<MarketplaceModelEndpointsRequestUpdateMarketplaceModelEndpoint> =
  s.object<MarketplaceModelEndpointsRequestUpdateMarketplaceModelEndpoint>(
    {
      endpointConfig: endpointConfigSchema,
      clientRequestToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
