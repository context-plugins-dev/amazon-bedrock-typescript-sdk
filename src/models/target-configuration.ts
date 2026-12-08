import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { httpTargetConfigurationSchema, type HttpTargetConfiguration } from "./http-target-configuration.js";
import {
  inferenceTargetConfigurationSchema,
  type InferenceTargetConfiguration,
} from "./inference-target-configuration.js";
import { mcpTargetConfigurationSchema, type McpTargetConfiguration } from "./mcp-target-configuration.js";

/** Exactly one member is set. */
export type TargetConfiguration = {
  /** Exactly one member is set. */
  mcp?: McpTargetConfiguration;
  /** Exactly one member is set. */
  http?: HttpTargetConfiguration;
  /** Exactly one member is set. */
  inference?: InferenceTargetConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const targetConfigurationSchema: Schema<TargetConfiguration> = s.object<TargetConfiguration>(
  {
    mcp: s.optional(s.lazy(() => mcpTargetConfigurationSchema)),
    http: s.optional(s.lazy(() => httpTargetConfigurationSchema)),
    inference: s.optional(s.lazy(() => inferenceTargetConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
