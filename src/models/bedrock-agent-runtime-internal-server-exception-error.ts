import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BedrockAgentRuntimeInternalServerExceptionError = {
  message?: string;
  /**
   * The reason for the exception. If the reason is BEDROCK_MODEL_INVOCATION_SERVICE_UNAVAILABLE,
   * the model invocation service is unavailable. Retry your request.
   */
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRuntimeInternalServerExceptionErrorSchema: Schema<BedrockAgentRuntimeInternalServerExceptionError> =
  s.object<BedrockAgentRuntimeInternalServerExceptionError>(
    {
      message: s.optional(s.string()),
      reason: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
