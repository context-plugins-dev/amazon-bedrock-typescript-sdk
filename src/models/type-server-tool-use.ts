import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type for the tool request. */
export const TypeServerToolUse = {
  ServerToolUse: "server_tool_use",
} as const;
export type TypeServerToolUse = (typeof TypeServerToolUse)[keyof typeof TypeServerToolUse] | (string & {});

export const typeServerToolUseSchema: EnumSchema<TypeServerToolUse> =
  s.enumOf<TypeServerToolUse>(TypeServerToolUse);
