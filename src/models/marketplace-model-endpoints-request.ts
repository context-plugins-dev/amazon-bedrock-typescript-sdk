import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { endpointConfigSchema, type EndpointConfig } from "./endpoint-config.js";
import { tagSchema, type Tag } from "./tag.js";

export type MarketplaceModelEndpointsRequest = {
  /**
   * The ARN of the model from Amazon Bedrock Marketplace that you want to deploy to the endpoint.
   */
  modelSourceIdentifier: string;
  /** Exactly one member is set. */
  endpointConfig: EndpointConfig;
  /**
   * Indicates whether you accept the end-user license agreement (EULA) for the model. Set to true
   * to accept the EULA.
   */
  acceptEula?: boolean;
  /**
   * The name of the endpoint. This name must be unique within your Amazon Web Services account and
   * region.
   */
  endpointName: string;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * This token is listed as not required because Amazon Web Services SDKs automatically generate it
   * for you and set this parameter. If you're not using the Amazon Web Services SDK or the CLI, you
   * must provide this token or the action will fail.
   */
  clientRequestToken?: string;
  /**
   * An array of key-value pairs to apply to the underlying Amazon SageMaker endpoint. You can use
   * these tags to organize and identify your Amazon Web Services resources.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const marketplaceModelEndpointsRequestSchema: Schema<MarketplaceModelEndpointsRequest> =
  s.object<MarketplaceModelEndpointsRequest>(
    {
      modelSourceIdentifier: s.string(),
      endpointConfig: endpointConfigSchema,
      acceptEula: s.optional(s.boolean()),
      endpointName: s.string(),
      clientRequestToken: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  );
