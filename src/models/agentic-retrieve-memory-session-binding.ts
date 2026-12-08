import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AgenticRetrieveMemorySessionBinding = {
  /**
   * The identifier of the end user or agent that the session belongs to. This identifier scopes
   * session history so that one actor's history is never returned for another. You are responsible
   * for sending the correct actor value.
   */
  actorId: string;
  /**
   * The identifier of the session to restore and continue. You are responsible for sending the
   * correct session value.
   */
  sessionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agenticRetrieveMemorySessionBindingSchema: Schema<AgenticRetrieveMemorySessionBinding> =
  s.object<AgenticRetrieveMemorySessionBinding>(
    {
      actorId: s.string(),
      sessionId: s.string(),
    },
    { additionalProperties: s.json() },
  );
