import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mcpGatewayConfigurationSchema, type McpGatewayConfiguration } from "./mcp-gateway-configuration.js";

/** Exactly one member is set. */
export type GatewayProtocolConfiguration = {
  mcp?: McpGatewayConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewayProtocolConfigurationSchema: Schema<GatewayProtocolConfiguration> =
  s.object<GatewayProtocolConfiguration>(
    {
      mcp: s.optional(s.lazy(() => mcpGatewayConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
