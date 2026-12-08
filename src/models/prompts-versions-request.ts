import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PromptsVersionsRequest = {
  /** A description for the version of the prompt. */
  description?: string;
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If this token matches a previous request, Amazon Bedrock ignores the request, but does
   * not return an error. For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /**
   * Any tags that you want to attach to the version of the prompt. For more information, see
   * Tagging resources in Amazon Bedrock.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const promptsVersionsRequestSchema: Schema<PromptsVersionsRequest> = s.object<PromptsVersionsRequest>(
  {
    description: s.optional(s.string()),
    clientToken: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
