import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { harnessStreamMetricsSchema, type HarnessStreamMetrics } from "./harness-stream-metrics.js";
import { harnessTokenUsageSchema, type HarnessTokenUsage } from "./harness-token-usage.js";

export type HarnessMetadataEvent = {
  usage: HarnessTokenUsage;
  metrics: HarnessStreamMetrics;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessMetadataEventSchema: Schema<HarnessMetadataEvent> = s.object<HarnessMetadataEvent>(
  {
    usage: harnessTokenUsageSchema,
    metrics: harnessStreamMetricsSchema,
  },
  { additionalProperties: s.json() },
);
