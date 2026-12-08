import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConverseStreamMetrics = {
  /** The latency for the streaming request, in milliseconds. */
  latencyMs: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const converseStreamMetricsSchema: Schema<ConverseStreamMetrics> = s.object<ConverseStreamMetrics>(
  {
    latencyMs: s.int(),
  },
  { additionalProperties: s.json() },
);
