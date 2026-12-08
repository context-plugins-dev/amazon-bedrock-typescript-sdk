import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The evaluation level that determines the scope of evaluation. Valid values are TOOL_CALL for
 * individual tool invocations, TRACE for single request-response interactions, or SESSION for
 * entire conversation sessions.
 */
export const LevelEvaluatorsCreateRequest = {
  ToolCall: "TOOL_CALL",
  Trace: "TRACE",
  Session: "SESSION",
} as const;
export type LevelEvaluatorsCreateRequest =
  | (typeof LevelEvaluatorsCreateRequest)[keyof typeof LevelEvaluatorsCreateRequest]
  | (string & {});

export const levelEvaluatorsCreateRequestSchema: EnumSchema<LevelEvaluatorsCreateRequest> =
  s.enumOf<LevelEvaluatorsCreateRequest>(LevelEvaluatorsCreateRequest);
