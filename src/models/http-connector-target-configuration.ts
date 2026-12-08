import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { httpConnectorSourceSchema, type HttpConnectorSource } from "./http-connector-source.js";

export type HttpConnectorTargetConfiguration = {
  source: HttpConnectorSource;
  /**
   * The resource parameters for this connector (for example, memoryId). The service validates these
   * parameters against the request path at runtime.
   */
  parameters?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const httpConnectorTargetConfigurationSchema: Schema<HttpConnectorTargetConfiguration> =
  s.object<HttpConnectorTargetConfiguration>(
    {
      source: httpConnectorSourceSchema,
      parameters: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
