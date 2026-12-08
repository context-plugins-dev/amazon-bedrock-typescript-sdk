import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BedrockAgentcoreServiceUnavailableExceptionError = {
  /** A message that describes the error. */
  message: string;
  /** The number of seconds to wait before you retry the request. */
  retryAfterSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentcoreServiceUnavailableExceptionErrorSchema: Schema<BedrockAgentcoreServiceUnavailableExceptionError> =
  s.object<BedrockAgentcoreServiceUnavailableExceptionError>(
    {
      message: s.string(),
      retryAfterSeconds: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
