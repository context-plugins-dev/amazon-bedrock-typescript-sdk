import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type for the tool request. */
export const TypeToolUseBlock = {
  ServerToolUse: "server_tool_use",
} as const;
export type TypeToolUseBlock = (typeof TypeToolUseBlock)[keyof typeof TypeToolUseBlock] | (string & {});

export const typeToolUseBlockSchema: EnumSchema<TypeToolUseBlock> =
  s.enumOf<TypeToolUseBlock>(TypeToolUseBlock);
