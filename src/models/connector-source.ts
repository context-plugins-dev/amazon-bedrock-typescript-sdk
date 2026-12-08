import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectorSource = {
  /** The identifier for the connector integration (for example, bedrock-knowledge-bases). */
  connectorId: string;
  /**
   * The version of the connector to use (for example, 1.1.0). If you don't specify a version, the
   * service uses the latest available version.
   */
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectorSourceSchema: Schema<ConnectorSource> = s.object<ConnectorSource>(
  {
    connectorId: s.string(),
    version: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
