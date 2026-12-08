import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of tool use that produced this result. */
export const TypeHarnessToolResultBlock = {
  ToolUse: "tool_use",
  ServerToolUse: "server_tool_use",
  McpToolUse: "mcp_tool_use",
} as const;
export type TypeHarnessToolResultBlock =
  | (typeof TypeHarnessToolResultBlock)[keyof typeof TypeHarnessToolResultBlock]
  | (string & {});

export const typeHarnessToolResultBlockSchema: EnumSchema<TypeHarnessToolResultBlock> =
  s.enumOf<TypeHarnessToolResultBlock>(TypeHarnessToolResultBlock);
