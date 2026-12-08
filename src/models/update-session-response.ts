import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sessionStatusUpdateSessionResponseSchema,
  type SessionStatusUpdateSessionResponse,
} from "./session-status-update-session-response.js";

export type UpdateSessionResponse = {
  /** The unique identifier of the session you updated. */
  sessionId: string;
  /** The Amazon Resource Name (ARN) of the session that was updated. */
  sessionArn: string;
  /** The status of the session you updated. */
  sessionStatus: SessionStatusUpdateSessionResponse;
  /** The timestamp for when the session was created. */
  createdAt: Date;
  /** The timestamp for when the session was last modified. */
  lastUpdatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateSessionResponseSchema: Schema<UpdateSessionResponse> = s.object<UpdateSessionResponse>(
  {
    sessionId: s.string(),
    sessionArn: s.string(),
    sessionStatus: sessionStatusUpdateSessionResponseSchema,
    createdAt: s.dateTime(),
    lastUpdatedAt: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
