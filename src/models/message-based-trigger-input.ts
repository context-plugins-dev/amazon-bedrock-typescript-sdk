import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MessageBasedTriggerInput = {
  /** The number of messages that trigger memory processing. */
  messageCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const messageBasedTriggerInputSchema: Schema<MessageBasedTriggerInput> =
  s.object<MessageBasedTriggerInput>(
    {
      messageCount: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
