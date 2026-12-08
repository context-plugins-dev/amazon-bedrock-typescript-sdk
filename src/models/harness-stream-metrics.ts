import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HarnessStreamMetrics = {
  /** The end-to-end latency of the invocation in milliseconds. */
  latencyMs: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessStreamMetricsSchema: Schema<HarnessStreamMetrics> = s.object<HarnessStreamMetrics>(
  {
    latencyMs: s.int(),
  },
  { additionalProperties: s.json() },
);
