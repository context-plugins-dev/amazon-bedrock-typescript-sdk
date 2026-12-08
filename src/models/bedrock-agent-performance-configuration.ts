import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  latencyAmazonBedrockFlowsApiSchema,
  type LatencyAmazonBedrockFlowsApi,
} from "./latency-amazon-bedrock-flows-api.js";

export type BedrockAgentPerformanceConfiguration = {
  /** The latency optimization setting. */
  latency?: LatencyAmazonBedrockFlowsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentPerformanceConfigurationSchema: Schema<BedrockAgentPerformanceConfiguration> =
  s.object<BedrockAgentPerformanceConfiguration>(
    {
      latency: s.optional(s.lazy(() => latencyAmazonBedrockFlowsApiSchema)),
    },
    { additionalProperties: s.json() },
  );
