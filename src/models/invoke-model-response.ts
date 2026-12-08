import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  performanceConfigLatencySchema,
  type PerformanceConfigLatency,
} from "./performance-config-latency.js";
import {
  serviceTierAmazonBedrockInferenceApiSchema,
  type ServiceTierAmazonBedrockInferenceApi,
} from "./service-tier-amazon-bedrock-inference-api.js";

export type InvokeModelResponse = {
  /**
   * Inference response from the model in the format specified in the contentType header. To see the
   * format and content of the request and response bodies for different models, refer to Inference
   * parameters.
   */
  body: string;
  /** The MIME type of the inference result. */
  contentType: string;
  /** Model performance settings for the request. */
  performanceConfigLatency?: PerformanceConfigLatency;
  /** Specifies the processing tier type used for serving the request. */
  serviceTier?: ServiceTierAmazonBedrockInferenceApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invokeModelResponseSchema: Schema<InvokeModelResponse> = s.object<InvokeModelResponse>(
  {
    body: s.string(),
    contentType: s.string(),
    performanceConfigLatency: s.optional(s.lazy(() => performanceConfigLatencySchema)),
    serviceTier: s.optional(s.lazy(() => serviceTierAmazonBedrockInferenceApiSchema)),
  },
  { additionalProperties: s.json() },
);
