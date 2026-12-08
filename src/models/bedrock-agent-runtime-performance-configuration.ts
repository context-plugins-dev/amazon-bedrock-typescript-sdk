import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { latencySchema, type Latency } from "./latency.js";

export type BedrockAgentRuntimePerformanceConfiguration = {
  /** To use a latency-optimized version of the model, set to optimized. */
  latency?: Latency;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRuntimePerformanceConfigurationSchema: Schema<BedrockAgentRuntimePerformanceConfiguration> =
  s.object<BedrockAgentRuntimePerformanceConfiguration>(
    {
      latency: s.optional(s.lazy(() => latencySchema)),
    },
    { additionalProperties: s.json() },
  );
