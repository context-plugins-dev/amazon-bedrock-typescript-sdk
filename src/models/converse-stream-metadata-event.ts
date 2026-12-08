import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockRuntimePerformanceConfigurationSchema,
  type BedrockRuntimePerformanceConfiguration,
} from "./bedrock-runtime-performance-configuration.js";
import { converseStreamMetricsSchema, type ConverseStreamMetrics } from "./converse-stream-metrics.js";
import { converseStreamTraceSchema, type ConverseStreamTrace } from "./converse-stream-trace.js";
import { serviceTierSchema, type ServiceTier } from "./service-tier.js";
import { tokenUsageSchema, type TokenUsage } from "./token-usage.js";

export type ConverseStreamMetadataEvent = {
  usage: TokenUsage;
  metrics: ConverseStreamMetrics;
  trace?: ConverseStreamTrace;
  performanceConfig?: BedrockRuntimePerformanceConfiguration;
  serviceTier?: ServiceTier;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const converseStreamMetadataEventSchema: Schema<ConverseStreamMetadataEvent> =
  s.object<ConverseStreamMetadataEvent>(
    {
      usage: tokenUsageSchema,
      metrics: converseStreamMetricsSchema,
      trace: s.optional(s.lazy(() => converseStreamTraceSchema)),
      performanceConfig: s.optional(s.lazy(() => bedrockRuntimePerformanceConfigurationSchema)),
      serviceTier: s.optional(s.lazy(() => serviceTierSchema)),
    },
    { additionalProperties: s.json() },
  );
