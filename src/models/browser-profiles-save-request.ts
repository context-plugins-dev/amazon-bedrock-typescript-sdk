import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BrowserProfilesSaveRequest = {
  /**
   * The unique identifier of the browser associated with the session from which to save the
   * profile.
   */
  browserIdentifier: string;
  /**
   * The unique identifier of the browser session from which to save the profile. The session must
   * be active when saving the profile.
   */
  sessionId: string;
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If this token matches a previous request, Amazon Bedrock AgentCore ignores the request,
   * but does not return an error.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const browserProfilesSaveRequestSchema: Schema<BrowserProfilesSaveRequest> =
  s.object<BrowserProfilesSaveRequest>(
    {
      browserIdentifier: s.string(),
      sessionId: s.string(),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
