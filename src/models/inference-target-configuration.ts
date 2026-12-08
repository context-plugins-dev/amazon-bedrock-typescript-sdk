import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  inferenceConnectorTargetConfigurationSchema,
  type InferenceConnectorTargetConfiguration,
} from "./inference-connector-target-configuration.js";
import {
  inferenceProviderTargetConfigurationSchema,
  type InferenceProviderTargetConfiguration,
} from "./inference-provider-target-configuration.js";

/** Exactly one member is set. */
export type InferenceTargetConfiguration = {
  connector?: InferenceConnectorTargetConfiguration;
  provider?: InferenceProviderTargetConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inferenceTargetConfigurationSchema: Schema<InferenceTargetConfiguration> =
  s.object<InferenceTargetConfiguration>(
    {
      connector: s.optional(s.lazy(() => inferenceConnectorTargetConfigurationSchema)),
      provider: s.optional(s.lazy(() => inferenceProviderTargetConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
