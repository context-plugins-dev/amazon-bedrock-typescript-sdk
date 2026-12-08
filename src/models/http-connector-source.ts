import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HttpConnectorSource = {
  /** The identifier for the HTTP connector integration. */
  connectorId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const httpConnectorSourceSchema: Schema<HttpConnectorSource> = s.object<HttpConnectorSource>(
  {
    connectorId: s.string(),
  },
  { additionalProperties: s.json() },
);
