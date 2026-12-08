import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MessageMetadata = {
  /** The identifier of the event associated with this message. */
  eventId: string;
  /** The position of this message within that event’s ordered list of messages. */
  messageIndex: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const messageMetadataSchema: Schema<MessageMetadata> = s.object<MessageMetadata>(
  {
    eventId: s.string(),
    messageIndex: s.int(),
  },
  { additionalProperties: s.json() },
);
