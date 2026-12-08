import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiGatewayTargetConfigurationSchema,
  type ApiGatewayTargetConfiguration,
} from "./api-gateway-target-configuration.js";
import { apiSchemaConfigurationSchema, type ApiSchemaConfiguration } from "./api-schema-configuration.js";
import {
  connectorTargetConfigurationSchema,
  type ConnectorTargetConfiguration,
} from "./connector-target-configuration.js";
import {
  mcpLambdaTargetConfigurationSchema,
  type McpLambdaTargetConfiguration,
} from "./mcp-lambda-target-configuration.js";
import {
  mcpServerTargetConfigurationSchema,
  type McpServerTargetConfiguration,
} from "./mcp-server-target-configuration.js";

/** Exactly one member is set. */
export type McpTargetConfiguration = {
  /** Exactly one member is set. */
  openApiSchema?: ApiSchemaConfiguration;
  /** Exactly one member is set. */
  smithyModel?: ApiSchemaConfiguration;
  lambda?: McpLambdaTargetConfiguration;
  mcpServer?: McpServerTargetConfiguration;
  apiGateway?: ApiGatewayTargetConfiguration;
  connector?: ConnectorTargetConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mcpTargetConfigurationSchema: Schema<McpTargetConfiguration> = s.object<McpTargetConfiguration>(
  {
    openApiSchema: s.optional(s.lazy(() => apiSchemaConfigurationSchema)),
    smithyModel: s.optional(s.lazy(() => apiSchemaConfigurationSchema)),
    lambda: s.optional(s.lazy(() => mcpLambdaTargetConfigurationSchema)),
    mcpServer: s.optional(s.lazy(() => mcpServerTargetConfigurationSchema)),
    apiGateway: s.optional(s.lazy(() => apiGatewayTargetConfigurationSchema)),
    connector: s.optional(s.lazy(() => connectorTargetConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
