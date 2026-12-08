import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The message's role. */
export const RoleBedrockAgentRuntimeMessage = {
  User: "user",
  Assistant: "assistant",
} as const;
export type RoleBedrockAgentRuntimeMessage =
  | (typeof RoleBedrockAgentRuntimeMessage)[keyof typeof RoleBedrockAgentRuntimeMessage]
  | (string & {});

export const roleBedrockAgentRuntimeMessageSchema: EnumSchema<RoleBedrockAgentRuntimeMessage> =
  s.enumOf<RoleBedrockAgentRuntimeMessage>(RoleBedrockAgentRuntimeMessage);
