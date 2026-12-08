import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectorParameterOverrideSchema,
  type ConnectorParameterOverride,
} from "./connector-parameter-override.js";

export type ConnectorConfiguration = {
  /** The tool or operation name (for example, retrieve or webSearch). */
  name: string;
  /** An agent-facing description override for this tool. */
  description?: string;
  /** Parameters to set as fixed or default values when provisioning this tool. */
  parameterValues?: Record<string, unknown>;
  /** Parameters to expose to the agent at runtime, with optional description overrides. */
  parameterOverrides?: ConnectorParameterOverride[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectorConfigurationSchema: Schema<ConnectorConfiguration> = s.object<ConnectorConfiguration>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    parameterValues: s.optional(s.record(s.string(), s.unknown())),
    parameterOverrides: s.optional(s.array(s.lazy(() => connectorParameterOverrideSchema))),
  },
  { additionalProperties: s.json() },
);
