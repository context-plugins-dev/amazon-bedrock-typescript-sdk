import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { methodSchema, type Method } from "./method.js";

export type ApiGatewayToolOverride = {
  /** The name of tool. Identifies the tool in the Model Context Protocol. */
  name: string;
  /**
   * The description of the tool. Provides information about the purpose and usage of the tool. If
   * not provided, uses the description from the API's OpenAPI specification.
   */
  description?: string;
  /**
   * Resource path in the REST API (e.g., /pets). Must explicitly match an existing path in the REST
   * API.
   */
  path: string;
  /** The HTTP method to expose for the specified path. */
  method: Method;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiGatewayToolOverrideSchema: Schema<ApiGatewayToolOverride> = s.object<ApiGatewayToolOverride>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    path: s.string(),
    method: methodSchema,
  },
  { additionalProperties: s.json() },
);
