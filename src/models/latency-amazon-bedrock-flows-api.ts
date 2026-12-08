import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The latency optimization setting. */
export const LatencyAmazonBedrockFlowsApi = {
  Standard: "standard",
  Optimized: "optimized",
} as const;
export type LatencyAmazonBedrockFlowsApi =
  | (typeof LatencyAmazonBedrockFlowsApi)[keyof typeof LatencyAmazonBedrockFlowsApi]
  | (string & {});

export const latencyAmazonBedrockFlowsApiSchema: EnumSchema<LatencyAmazonBedrockFlowsApi> =
  s.enumOf<LatencyAmazonBedrockFlowsApi>(LatencyAmazonBedrockFlowsApi);
