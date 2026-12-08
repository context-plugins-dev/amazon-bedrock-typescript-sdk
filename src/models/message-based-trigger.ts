import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MessageBasedTrigger = {
  /** The number of messages that trigger memory processing. */
  messageCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const messageBasedTriggerSchema: Schema<MessageBasedTrigger> = s.object<MessageBasedTrigger>(
  {
    messageCount: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
