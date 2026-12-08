import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The updated evaluation level (TOOL_CALL, TRACE, or SESSION) that determines the scope of
 * evaluation.
 */
export const LevelEvaluatorsRequest = {
  ToolCall: "TOOL_CALL",
  Trace: "TRACE",
  Session: "SESSION",
} as const;
export type LevelEvaluatorsRequest =
  | (typeof LevelEvaluatorsRequest)[keyof typeof LevelEvaluatorsRequest]
  | (string & {});

export const levelEvaluatorsRequestSchema: EnumSchema<LevelEvaluatorsRequest> =
  s.enumOf<LevelEvaluatorsRequest>(LevelEvaluatorsRequest);
