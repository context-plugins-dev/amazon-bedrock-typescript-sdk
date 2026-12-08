import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiGatewayToolFilterSchema, type ApiGatewayToolFilter } from "./api-gateway-tool-filter.js";
import { apiGatewayToolOverrideSchema, type ApiGatewayToolOverride } from "./api-gateway-tool-override.js";

export type ApiGatewayToolConfiguration = {
  /** A list of explicit tool definitions with optional custom names and descriptions. */
  toolOverrides?: ApiGatewayToolOverride[];
  /**
   * A list of path and method patterns to expose as tools using metadata from the REST API's
   * OpenAPI specification.
   */
  toolFilters: ApiGatewayToolFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiGatewayToolConfigurationSchema: Schema<ApiGatewayToolConfiguration> =
  s.object<ApiGatewayToolConfiguration>(
    {
      toolOverrides: s.optional(s.array(s.lazy(() => apiGatewayToolOverrideSchema))),
      toolFilters: s.array(s.lazy(() => apiGatewayToolFilterSchema)),
    },
    { additionalProperties: s.json() },
  );
