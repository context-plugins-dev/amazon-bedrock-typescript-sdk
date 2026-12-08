import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AgenticRetrieveMessageContent = {
  /** The text content of the message. */
  text?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agenticRetrieveMessageContentSchema: Schema<AgenticRetrieveMessageContent> =
  s.object<AgenticRetrieveMessageContent>(
    {
      text: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
