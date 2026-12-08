import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  httpConnectorTargetConfigurationSchema,
  type HttpConnectorTargetConfiguration,
} from "./http-connector-target-configuration.js";
import {
  passthroughTargetConfigurationSchema,
  type PassthroughTargetConfiguration,
} from "./passthrough-target-configuration.js";
import {
  runtimeTargetConfigurationSchema,
  type RuntimeTargetConfiguration,
} from "./runtime-target-configuration.js";

/** Exactly one member is set. */
export type HttpTargetConfiguration = {
  agentcoreRuntime?: RuntimeTargetConfiguration;
  passthrough?: PassthroughTargetConfiguration;
  connector?: HttpConnectorTargetConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const httpTargetConfigurationSchema: Schema<HttpTargetConfiguration> =
  s.object<HttpTargetConfiguration>(
    {
      agentcoreRuntime: s.optional(s.lazy(() => runtimeTargetConfigurationSchema)),
      passthrough: s.optional(s.lazy(() => passthroughTargetConfigurationSchema)),
      connector: s.optional(s.lazy(() => httpConnectorTargetConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
