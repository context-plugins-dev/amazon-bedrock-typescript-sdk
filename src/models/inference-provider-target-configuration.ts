import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  inferenceOperationConfigurationSchema,
  type InferenceOperationConfiguration,
} from "./inference-operation-configuration.js";
import { modelMappingSchema, type ModelMapping } from "./model-mapping.js";

export type InferenceProviderTargetConfiguration = {
  /** The HTTPS endpoint of the inference provider that the gateway forwards requests to. */
  endpoint: string;
  modelMapping?: ModelMapping;
  /**
   * A list of per-operation configurations that map request paths to the models supported for each
   * operation.
   */
  operations?: InferenceOperationConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inferenceProviderTargetConfigurationSchema: Schema<InferenceProviderTargetConfiguration> =
  s.object<InferenceProviderTargetConfiguration>(
    {
      endpoint: s.string(),
      modelMapping: s.optional(s.lazy(() => modelMappingSchema)),
      operations: s.optional(s.array(s.lazy(() => inferenceOperationConfigurationSchema))),
    },
    { additionalProperties: s.json() },
  );
