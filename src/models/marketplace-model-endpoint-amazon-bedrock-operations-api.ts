import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { endpointConfigSchema, type EndpointConfig } from "./endpoint-config.js";
import {
  statusMarketplaceModelEndpointSchema,
  type StatusMarketplaceModelEndpoint,
} from "./status-marketplace-model-endpoint.js";

export type MarketplaceModelEndpointAmazonBedrockOperationsApi = {
  /** The Amazon Resource Name (ARN) of the endpoint. */
  endpointArn: string;
  /** The ARN of the model from Amazon Bedrock Marketplace that is deployed on this endpoint. */
  modelSourceIdentifier: string;
  /** The overall status of the endpoint in Amazon Bedrock Marketplace (e.g., ACTIVE, INACTIVE). */
  status?: StatusMarketplaceModelEndpoint;
  /** Additional information about the overall status, if available. */
  statusMessage?: string;
  /** The timestamp when the endpoint was registered. */
  createdAt: Date;
  /** The timestamp when the endpoint was last updated. */
  updatedAt: Date;
  /** Exactly one member is set. */
  endpointConfig: EndpointConfig;
  /** The current status of the endpoint (e.g., Creating, InService, Updating, Failed). */
  endpointStatus: string;
  /** Additional information about the endpoint status, if available. */
  endpointStatusMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const marketplaceModelEndpointAmazonBedrockOperationsApiSchema: Schema<MarketplaceModelEndpointAmazonBedrockOperationsApi> =
  s.object<MarketplaceModelEndpointAmazonBedrockOperationsApi>(
    {
      endpointArn: s.string(),
      modelSourceIdentifier: s.string(),
      status: s.optional(s.lazy(() => statusMarketplaceModelEndpointSchema)),
      statusMessage: s.optional(s.string()),
      createdAt: s.dateTime(),
      updatedAt: s.dateTime(),
      endpointConfig: endpointConfigSchema,
      endpointStatus: s.string(),
      endpointStatusMessage: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
