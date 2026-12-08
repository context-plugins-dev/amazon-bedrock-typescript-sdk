import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { roleMessageStartEventSchema, type RoleMessageStartEvent } from "./role-message-start-event.js";

export type MessageStartEvent = {
  /** The role for the message. */
  role: RoleMessageStartEvent;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const messageStartEventSchema: Schema<MessageStartEvent> = s.object<MessageStartEvent>(
  {
    role: roleMessageStartEventSchema,
  },
  { additionalProperties: s.json() },
);
