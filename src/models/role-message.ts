import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The role that the message plays in the message. */
export const RoleMessage = {
  User: "user",
  Assistant: "assistant",
  System: "system",
} as const;
export type RoleMessage = (typeof RoleMessage)[keyof typeof RoleMessage] | (string & {});

export const roleMessageSchema: EnumSchema<RoleMessage> = s.enumOf<RoleMessage>(RoleMessage);
