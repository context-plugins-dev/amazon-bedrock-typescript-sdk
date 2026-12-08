import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sessionStatusAmazonBedrockSessionsApiSchema,
  type SessionStatusAmazonBedrockSessionsApi,
} from "./session-status-amazon-bedrock-sessions-api.js";

export type SessionSummary = {
  /** The unique identifier for the session. */
  sessionId: string;
  /** The Amazon Resource Name (ARN) of the session. */
  sessionArn: string;
  /** The current status of the session. */
  sessionStatus: SessionStatusAmazonBedrockSessionsApi;
  /** The timestamp for when the session was created. */
  createdAt: Date;
  /** The timestamp for when the session was last modified. */
  lastUpdatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionSummarySchema: Schema<SessionSummary> = s.object<SessionSummary>(
  {
    sessionId: s.string(),
    sessionArn: s.string(),
    sessionStatus: sessionStatusAmazonBedrockSessionsApiSchema,
    createdAt: s.dateTime(),
    lastUpdatedAt: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
