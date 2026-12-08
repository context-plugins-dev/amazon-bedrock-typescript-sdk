import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectorConfigurationSchema, type ConnectorConfiguration } from "./connector-configuration.js";
import { connectorSourceSchema, type ConnectorSource } from "./connector-source.js";

export type ConnectorTargetConfiguration = {
  source: ConnectorSource;
  /**
   * A list of tool names to enable from this connector. If absent, all tools provided by the
   * connector are enabled.
   */
  enabled?: string[];
  /** A list of per-tool configurations for the connector. */
  configurations?: ConnectorConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectorTargetConfigurationSchema: Schema<ConnectorTargetConfiguration> =
  s.object<ConnectorTargetConfiguration>(
    {
      source: connectorSourceSchema,
      enabled: s.optional(s.array(s.string())),
      configurations: s.optional(s.array(s.lazy(() => connectorConfigurationSchema))),
    },
    { additionalProperties: s.json() },
  );
