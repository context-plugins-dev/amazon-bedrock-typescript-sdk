import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  httpApiSchemaConfigurationSchema,
  type HttpApiSchemaConfiguration,
} from "./http-api-schema-configuration.js";
import {
  protocolTypeAmazonBedrockOperationsApiSchema,
  type ProtocolTypeAmazonBedrockOperationsApi,
} from "./protocol-type-amazon-bedrock-operations-api.js";
import {
  staticQueryParameterConflictResolutionSchema,
  type StaticQueryParameterConflictResolution,
} from "./static-query-parameter-conflict-resolution.js";
import { stickinessConfigurationSchema, type StickinessConfiguration } from "./stickiness-configuration.js";

export type PassthroughTargetConfiguration = {
  /** The HTTPS endpoint that the gateway forwards requests to for this passthrough target. */
  endpoint: string;
  /**
   * The application protocol that the passthrough target implements. This value is required for
   * passthrough targets: MCP - The Model Context Protocol. A2A - The Agent-to-Agent protocol.
   * INFERENCE - The protocol for routing requests to a large language model (LLM) provider. CUSTOM
   * - A custom application protocol.
   */
  protocolType: ProtocolTypeAmazonBedrockOperationsApi;
  schema?: HttpApiSchemaConfiguration;
  stickinessConfiguration?: StickinessConfiguration;
  /**
   * A map of static query parameters that the gateway always appends to the outbound URL when
   * forwarding requests to the target. The total outbound URL length, which includes the endpoint
   * and the percent-encoded query parameters, is enforced by the service.
   */
  staticQueryParameters?: Record<string, string>;
  /**
   * Controls precedence when a client request supplies a query parameter whose name matches a
   * configured static query parameter. If not set, defaults to CLIENT_OVERRIDE: CLIENT_OVERRIDE -
   * The client-supplied value overrides the configured static value for that parameter name.
   * STATIC_OVERRIDE - The configured static value is retained, overriding the client-supplied value
   * for that parameter name.
   */
  staticQueryParameterConflictResolution?: StaticQueryParameterConflictResolution;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const passthroughTargetConfigurationSchema: Schema<PassthroughTargetConfiguration> =
  s.object<PassthroughTargetConfiguration>(
    {
      endpoint: s.string(),
      protocolType: protocolTypeAmazonBedrockOperationsApiSchema,
      schema: s.optional(s.lazy(() => httpApiSchemaConfigurationSchema)),
      stickinessConfiguration: s.optional(s.lazy(() => stickinessConfigurationSchema)),
      staticQueryParameters: s.optional(s.record(s.string(), s.string())),
      staticQueryParameterConflictResolution: s.optional(
        s.lazy(() => staticQueryParameterConflictResolutionSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
