import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of tool use. */
export const TypeToolUse = {
  ToolUse: "tool_use",
  ServerToolUse: "server_tool_use",
  McpToolUse: "mcp_tool_use",
} as const;
export type TypeToolUse = (typeof TypeToolUse)[keyof typeof TypeToolUse] | (string & {});

export const typeToolUseSchema: EnumSchema<TypeToolUse> = s.enumOf<TypeToolUse>(TypeToolUse);
