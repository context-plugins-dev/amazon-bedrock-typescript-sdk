import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sessionStatusAmazonBedrockSessionsApiSchema,
  type SessionStatusAmazonBedrockSessionsApi,
} from "./session-status-amazon-bedrock-sessions-api.js";

export type GetSessionResponse = {
  /** The unique identifier for the session in UUID format. */
  sessionId: string;
  /** The Amazon Resource Name (ARN) of the session. */
  sessionArn: string;
  /** The current status of the session. */
  sessionStatus: SessionStatusAmazonBedrockSessionsApi;
  /** The timestamp for when the session was created. */
  createdAt: Date;
  /** The timestamp for when the session was last modified. */
  lastUpdatedAt: Date;
  /** A map of key-value pairs containing attributes persisted across the session. */
  sessionMetadata?: Record<string, string>;
  /**
   * The Amazon Resource Name (ARN) of the Key Management Service key used to encrypt the session
   * data. For more information, see Amazon Bedrock session encryption.
   */
  encryptionKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSessionResponseSchema: Schema<GetSessionResponse> = s.object<GetSessionResponse>(
  {
    sessionId: s.string(),
    sessionArn: s.string(),
    sessionStatus: sessionStatusAmazonBedrockSessionsApiSchema,
    createdAt: s.dateTime(),
    lastUpdatedAt: s.dateTime(),
    sessionMetadata: s.optional(s.record(s.string(), s.string())),
    encryptionKeyArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
