import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BedrockAgentcoreSessionSummary = {
  /** The unique identifier of the session. */
  sessionId: string;
  /** The identifier of the actor associated with the session. */
  actorId: string;
  /** The timestamp when the session was created. */
  createdAt: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentcoreSessionSummarySchema: Schema<BedrockAgentcoreSessionSummary> =
  s.object<BedrockAgentcoreSessionSummary>(
    {
      sessionId: s.string(),
      actorId: s.string(),
      createdAt: s.string(),
    },
    { additionalProperties: s.json() },
  );
