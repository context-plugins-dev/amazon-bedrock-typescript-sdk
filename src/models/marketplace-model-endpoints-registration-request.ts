import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MarketplaceModelEndpointsRegistrationRequest = {
  /** The ARN of the model from Amazon Bedrock Marketplace that is deployed on the endpoint. */
  modelSourceIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const marketplaceModelEndpointsRegistrationRequestSchema: Schema<MarketplaceModelEndpointsRegistrationRequest> =
  s.object<MarketplaceModelEndpointsRegistrationRequest>(
    {
      modelSourceIdentifier: s.string(),
    },
    { additionalProperties: s.json() },
  );
