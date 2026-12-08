import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  flowConditionalConnectionConfigurationSchema,
  type FlowConditionalConnectionConfiguration,
} from "./flow-conditional-connection-configuration.js";
import {
  flowDataConnectionConfigurationSchema,
  type FlowDataConnectionConfiguration,
} from "./flow-data-connection-configuration.js";

/** Exactly one member is set. */
export type FlowConnectionConfiguration = {
  data?: FlowDataConnectionConfiguration;
  conditional?: FlowConditionalConnectionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowConnectionConfigurationSchema: Schema<FlowConnectionConfiguration> =
  s.object<FlowConnectionConfiguration>(
    {
      data: s.optional(s.lazy(() => flowDataConnectionConfigurationSchema)),
      conditional: s.optional(s.lazy(() => flowConditionalConnectionConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
