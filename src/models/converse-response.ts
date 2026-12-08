import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockRuntimePerformanceConfigurationSchema,
  type BedrockRuntimePerformanceConfiguration,
} from "./bedrock-runtime-performance-configuration.js";
import { converseMetricsSchema, type ConverseMetrics } from "./converse-metrics.js";
import { converseOutputSchema, type ConverseOutput } from "./converse-output.js";
import { converseTraceSchema, type ConverseTrace } from "./converse-trace.js";
import { serviceTierSchema, type ServiceTier } from "./service-tier.js";
import { stopReasonSchema, type StopReason } from "./stop-reason.js";
import { tokenUsageSchema, type TokenUsage } from "./token-usage.js";

export type ConverseResponse = {
  /** Exactly one member is set. */
  output: ConverseOutput;
  /** The reason why the model stopped generating output. */
  stopReason: StopReason;
  usage: TokenUsage;
  metrics: ConverseMetrics;
  /** Additional fields in the response that are unique to the model. */
  additionalModelResponseFields?: Record<string, unknown>;
  trace?: ConverseTrace;
  performanceConfig?: BedrockRuntimePerformanceConfiguration;
  serviceTier?: ServiceTier;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const converseResponseSchema: Schema<ConverseResponse> = s.object<ConverseResponse>(
  {
    output: converseOutputSchema,
    stopReason: stopReasonSchema,
    usage: tokenUsageSchema,
    metrics: converseMetricsSchema,
    additionalModelResponseFields: s.optional(s.record(s.string(), s.unknown())),
    trace: s.optional(s.lazy(() => converseTraceSchema)),
    performanceConfig: s.optional(s.lazy(() => bedrockRuntimePerformanceConfigurationSchema)),
    serviceTier: s.optional(s.lazy(() => serviceTierSchema)),
  },
  { additionalProperties: s.json() },
);
