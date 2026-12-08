import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The evaluation level (TOOL_CALL, TRACE, or SESSION) that determines the scope of evaluation. */
export const Level = {
  ToolCall: "TOOL_CALL",
  Trace: "TRACE",
  Session: "SESSION",
} as const;
export type Level = (typeof Level)[keyof typeof Level] | (string & {});

export const levelSchema: EnumSchema<Level> = s.enumOf<Level>(Level);
