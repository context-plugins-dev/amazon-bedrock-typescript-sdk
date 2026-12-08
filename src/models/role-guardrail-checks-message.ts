import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The role of the message sender. */
export const RoleGuardrailChecksMessage = {
  User: "user",
  Assistant: "assistant",
  System: "system",
} as const;
export type RoleGuardrailChecksMessage =
  | (typeof RoleGuardrailChecksMessage)[keyof typeof RoleGuardrailChecksMessage]
  | (string & {});

export const roleGuardrailChecksMessageSchema: EnumSchema<RoleGuardrailChecksMessage> =
  s.enumOf<RoleGuardrailChecksMessage>(RoleGuardrailChecksMessage);
