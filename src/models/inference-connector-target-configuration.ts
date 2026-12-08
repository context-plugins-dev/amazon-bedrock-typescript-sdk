import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  inferenceConnectorSourceSchema,
  type InferenceConnectorSource,
} from "./inference-connector-source.js";

export type InferenceConnectorTargetConfiguration = {
  source: InferenceConnectorSource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inferenceConnectorTargetConfigurationSchema: Schema<InferenceConnectorTargetConfiguration> =
  s.object<InferenceConnectorTargetConfiguration>(
    {
      source: inferenceConnectorSourceSchema,
    },
    { additionalProperties: s.json() },
  );
