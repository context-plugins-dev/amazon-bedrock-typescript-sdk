import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UserIntentAffectedSession = {
  /** The unique identifier of the session. */
  sessionId: string;
  /** The user messages from this session that contributed to the intent cluster. */
  userMessages: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userIntentAffectedSessionSchema: Schema<UserIntentAffectedSession> =
  s.object<UserIntentAffectedSession>(
    {
      sessionId: s.string(),
      userMessages: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
