import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  latencyAmazonBedrockEvaluationJobsApiSchema,
  type LatencyAmazonBedrockEvaluationJobsApi,
} from "./latency-amazon-bedrock-evaluation-jobs-api.js";

export type PerformanceConfiguration = {
  /**
   * Specifies whether to use the latency-optimized or standard version of a model or inference
   * profile.
   */
  latency?: LatencyAmazonBedrockEvaluationJobsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const performanceConfigurationSchema: Schema<PerformanceConfiguration> =
  s.object<PerformanceConfiguration>(
    {
      latency: s.optional(s.lazy(() => latencyAmazonBedrockEvaluationJobsApiSchema)),
    },
    { additionalProperties: s.json() },
  );
