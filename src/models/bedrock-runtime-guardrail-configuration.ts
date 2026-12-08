import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  traceAmazonBedrockConverseApiSchema,
  type TraceAmazonBedrockConverseApi,
} from "./trace-amazon-bedrock-converse-api.js";

export type BedrockRuntimeGuardrailConfiguration = {
  /** The identifier for the guardrail. */
  guardrailIdentifier?: string;
  /** The version of the guardrail. */
  guardrailVersion?: string;
  /** The trace behavior for the guardrail. */
  trace?: TraceAmazonBedrockConverseApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockRuntimeGuardrailConfigurationSchema: Schema<BedrockRuntimeGuardrailConfiguration> =
  s.object<BedrockRuntimeGuardrailConfiguration>(
    {
      guardrailIdentifier: s.optional(s.string()),
      guardrailVersion: s.optional(s.string()),
      trace: s.optional(s.lazy(() => traceAmazonBedrockConverseApiSchema)),
    },
    { additionalProperties: s.json() },
  );
