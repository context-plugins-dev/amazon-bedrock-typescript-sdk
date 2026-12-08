import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmznBedrockPerformanceConfigLatency = {
  Standard: "standard",
  Optimized: "optimized",
} as const;
export type XAmznBedrockPerformanceConfigLatency =
  | (typeof XAmznBedrockPerformanceConfigLatency)[keyof typeof XAmznBedrockPerformanceConfigLatency]
  | (string & {});

export const xAmznBedrockPerformanceConfigLatencySchema: EnumSchema<XAmznBedrockPerformanceConfigLatency> =
  s.enumOf<XAmznBedrockPerformanceConfigLatency>(XAmznBedrockPerformanceConfigLatency);
