import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GuardrailsRequest = {
  /** A description of the guardrail version. */
  description?: string;
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than once.
   * If this token matches a previous request, Amazon Bedrock ignores the request, but does not
   * return an error. For more information, see Ensuring idempotency in the Amazon S3 User Guide.
   */
  clientRequestToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailsRequestSchema: Schema<GuardrailsRequest> = s.object<GuardrailsRequest>(
  {
    description: s.optional(s.string()),
    clientRequestToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
