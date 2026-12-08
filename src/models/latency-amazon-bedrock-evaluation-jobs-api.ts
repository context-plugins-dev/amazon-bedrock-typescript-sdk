import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether to use the latency-optimized or standard version of a model or inference
 * profile.
 */
export const LatencyAmazonBedrockEvaluationJobsApi = {
  Standard: "standard",
  Optimized: "optimized",
} as const;
export type LatencyAmazonBedrockEvaluationJobsApi =
  | (typeof LatencyAmazonBedrockEvaluationJobsApi)[keyof typeof LatencyAmazonBedrockEvaluationJobsApi]
  | (string & {});

export const latencyAmazonBedrockEvaluationJobsApiSchema: EnumSchema<LatencyAmazonBedrockEvaluationJobsApi> =
  s.enumOf<LatencyAmazonBedrockEvaluationJobsApi>(LatencyAmazonBedrockEvaluationJobsApi);
