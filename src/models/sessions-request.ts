import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SessionsRequest = {
  /**
   * A map of key-value pairs containing attributes to be persisted across the session. For example,
   * the user's ID, their language preference, and the type of device they are using.
   */
  sessionMetadata?: Record<string, string>;
  /**
   * The Amazon Resource Name (ARN) of the KMS key to use to encrypt the session data. The user or
   * role creating the session must have permission to use the key. For more information, see Amazon
   * Bedrock session encryption.
   */
  encryptionKeyArn?: string;
  /** Specify the key-value pairs for the tags that you want to attach to the session. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionsRequestSchema: Schema<SessionsRequest> = s.object<SessionsRequest>(
  {
    sessionMetadata: s.optional(s.record(s.string(), s.string())),
    encryptionKeyArn: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
