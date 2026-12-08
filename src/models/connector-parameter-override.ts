import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectorParameterOverride = {
  /** A JSON Pointer path identifying the parameter (for example, /numberOfResults or /filter). */
  path: string;
  /** An agent-facing description override for this parameter. */
  description?: string;
  /** Whether this parameter is visible to the agent. If not specified, uses the service default. */
  visible?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectorParameterOverrideSchema: Schema<ConnectorParameterOverride> =
  s.object<ConnectorParameterOverride>(
    {
      path: s.string(),
      description: s.optional(s.string()),
      visible: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
