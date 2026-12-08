import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The role of the participant in the conversation (for example, "user" or "assistant"). */
export const RoleConversational = {
  Assistant: "ASSISTANT",
  User: "USER",
  Tool: "TOOL",
  Other: "OTHER",
} as const;
export type RoleConversational = (typeof RoleConversational)[keyof typeof RoleConversational] | (string & {});

export const roleConversationalSchema: EnumSchema<RoleConversational> =
  s.enumOf<RoleConversational>(RoleConversational);
