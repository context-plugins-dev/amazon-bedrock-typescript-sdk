import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SessionsInvocationsRequest = {
  /** A unique identifier for the invocation in UUID format. */
  invocationId?: string;
  /**
   * A description for the interactions in the invocation. For example, "User asking about weather
   * in Seattle".
   */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionsInvocationsRequestSchema: Schema<SessionsInvocationsRequest> =
  s.object<SessionsInvocationsRequest>(
    {
      invocationId: s.optional(s.string()),
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
