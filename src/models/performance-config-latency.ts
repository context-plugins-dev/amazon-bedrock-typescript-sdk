import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Model performance settings for the request. */
export const PerformanceConfigLatency = {
  Standard: "standard",
  Optimized: "optimized",
} as const;
export type PerformanceConfigLatency =
  | (typeof PerformanceConfigLatency)[keyof typeof PerformanceConfigLatency]
  | (string & {});

export const performanceConfigLatencySchema: EnumSchema<PerformanceConfigLatency> =
  s.enumOf<PerformanceConfigLatency>(PerformanceConfigLatency);
