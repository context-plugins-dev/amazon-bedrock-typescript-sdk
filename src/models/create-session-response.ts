import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sessionStatusAmazonBedrockSessionsApiSchema,
  type SessionStatusAmazonBedrockSessionsApi,
} from "./session-status-amazon-bedrock-sessions-api.js";

export type CreateSessionResponse = {
  /** The unique identifier for the session. */
  sessionId: string;
  /** The Amazon Resource Name (ARN) of the created session. */
  sessionArn: string;
  /** The current status of the session. */
  sessionStatus: SessionStatusAmazonBedrockSessionsApi;
  /** The timestamp for when the session was created. */
  createdAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createSessionResponseSchema: Schema<CreateSessionResponse> = s.object<CreateSessionResponse>(
  {
    sessionId: s.string(),
    sessionArn: s.string(),
    sessionStatus: sessionStatusAmazonBedrockSessionsApiSchema,
    createdAt: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
