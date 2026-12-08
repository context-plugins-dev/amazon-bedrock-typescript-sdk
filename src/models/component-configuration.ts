import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ComponentConfiguration = {
  /** The configuration values as a flexible JSON document. */
  configuration: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const componentConfigurationSchema: Schema<ComponentConfiguration> = s.object<ComponentConfiguration>(
  {
    configuration: s.record(s.string(), s.unknown()),
  },
  { additionalProperties: s.json() },
);
