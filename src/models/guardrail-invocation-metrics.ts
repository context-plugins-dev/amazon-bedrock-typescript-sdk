import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { guardrailCoverageSchema, type GuardrailCoverage } from "./guardrail-coverage.js";
import { guardrailUsageSchema, type GuardrailUsage } from "./guardrail-usage.js";

export type GuardrailInvocationMetrics = {
  /** The processing latency details for the guardrail invocation metrics. */
  guardrailProcessingLatency?: number;
  usage?: GuardrailUsage;
  guardrailCoverage?: GuardrailCoverage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailInvocationMetricsSchema: Schema<GuardrailInvocationMetrics> =
  s.object<GuardrailInvocationMetrics>(
    {
      guardrailProcessingLatency: s.optional(s.int()),
      usage: s.optional(s.lazy(() => guardrailUsageSchema)),
      guardrailCoverage: s.optional(s.lazy(() => guardrailCoverageSchema)),
    },
    { additionalProperties: s.json() },
  );
