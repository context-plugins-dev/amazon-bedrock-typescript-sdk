import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SessionsRequestUpdateSession = {
  /**
   * A map of key-value pairs containing attributes to be persisted across the session. For example
   * the user's ID, their language preference, and the type of device they are using.
   */
  sessionMetadata?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionsRequestUpdateSessionSchema: Schema<SessionsRequestUpdateSession> =
  s.object<SessionsRequestUpdateSession>(
    {
      sessionMetadata: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
