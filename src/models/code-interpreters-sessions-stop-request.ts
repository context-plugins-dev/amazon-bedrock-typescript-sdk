import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CodeInterpretersSessionsStopRequest = {
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If this token matches a previous request, Amazon Bedrock AgentCore ignores the request,
   * but does not return an error.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codeInterpretersSessionsStopRequestSchema: Schema<CodeInterpretersSessionsStopRequest> =
  s.object<CodeInterpretersSessionsStopRequest>(
    {
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
