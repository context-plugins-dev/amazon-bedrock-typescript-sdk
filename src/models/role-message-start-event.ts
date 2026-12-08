import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The role for the message. */
export const RoleMessageStartEvent = {
  User: "user",
  Assistant: "assistant",
  System: "system",
} as const;
export type RoleMessageStartEvent =
  | (typeof RoleMessageStartEvent)[keyof typeof RoleMessageStartEvent]
  | (string & {});

export const roleMessageStartEventSchema: EnumSchema<RoleMessageStartEvent> =
  s.enumOf<RoleMessageStartEvent>(RoleMessageStartEvent);
