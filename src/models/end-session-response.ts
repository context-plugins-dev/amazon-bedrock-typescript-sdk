import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sessionStatusEndSessionResponseSchema,
  type SessionStatusEndSessionResponse,
} from "./session-status-end-session-response.js";

export type EndSessionResponse = {
  /** The unique identifier of the session you ended. */
  sessionId: string;
  /** The Amazon Resource Name (ARN) of the session you ended. */
  sessionArn: string;
  /** The current status of the session you ended. */
  sessionStatus: SessionStatusEndSessionResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const endSessionResponseSchema: Schema<EndSessionResponse> = s.object<EndSessionResponse>(
  {
    sessionId: s.string(),
    sessionArn: s.string(),
    sessionStatus: sessionStatusEndSessionResponseSchema,
  },
  { additionalProperties: s.json() },
);
