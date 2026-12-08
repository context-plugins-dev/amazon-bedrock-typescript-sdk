import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  performanceConfigLatencySchema,
  type PerformanceConfigLatency,
} from "./performance-config-latency.js";
import { responseStreamSchema, type ResponseStream } from "./response-stream.js";
import {
  serviceTierAmazonBedrockInferenceApiSchema,
  type ServiceTierAmazonBedrockInferenceApi,
} from "./service-tier-amazon-bedrock-inference-api.js";

export type InvokeModelWithResponseStreamResponse = {
  /** Exactly one member is set. */
  body: ResponseStream;
  /** The MIME type of the inference result. */
  contentType: string;
  /** Model performance settings for the request. */
  performanceConfigLatency?: PerformanceConfigLatency;
  /** Specifies the processing tier type used for serving the request. */
  serviceTier?: ServiceTierAmazonBedrockInferenceApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invokeModelWithResponseStreamResponseSchema: Schema<InvokeModelWithResponseStreamResponse> =
  s.object<InvokeModelWithResponseStreamResponse>(
    {
      body: responseStreamSchema,
      contentType: s.string(),
      performanceConfigLatency: s.optional(s.lazy(() => performanceConfigLatencySchema)),
      serviceTier: s.optional(s.lazy(() => serviceTierAmazonBedrockInferenceApiSchema)),
    },
    { additionalProperties: s.json() },
  );
