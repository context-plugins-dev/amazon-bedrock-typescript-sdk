import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { streamProcessingModeSchema, type StreamProcessingMode } from "./stream-processing-mode.js";
import {
  traceAmazonBedrockConverseApiSchema,
  type TraceAmazonBedrockConverseApi,
} from "./trace-amazon-bedrock-converse-api.js";

export type GuardrailStreamConfiguration = {
  /** The identifier for the guardrail. */
  guardrailIdentifier?: string;
  /** The version of the guardrail. */
  guardrailVersion?: string;
  /** The trace behavior for the guardrail. */
  trace?: TraceAmazonBedrockConverseApi;
  /**
   * The processing mode. The processing mode. For more information, see Configure streaming
   * response behavior in the Amazon Bedrock User Guide.
   */
  streamProcessingMode?: StreamProcessingMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailStreamConfigurationSchema: Schema<GuardrailStreamConfiguration> =
  s.object<GuardrailStreamConfiguration>(
    {
      guardrailIdentifier: s.optional(s.string()),
      guardrailVersion: s.optional(s.string()),
      trace: s.optional(s.lazy(() => traceAmazonBedrockConverseApiSchema)),
      streamProcessingMode: s.optional(s.lazy(() => streamProcessingModeSchema)),
    },
    { additionalProperties: s.json() },
  );
