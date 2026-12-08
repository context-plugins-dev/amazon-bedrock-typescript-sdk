import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The reason why the model stopped generating output. */
export const StopReason = {
  EndTurn: "end_turn",
  ToolUse: "tool_use",
  MaxTokens: "max_tokens",
  StopSequence: "stop_sequence",
  GuardrailIntervened: "guardrail_intervened",
  ContentFiltered: "content_filtered",
  MalformedModelOutput: "malformed_model_output",
  MalformedToolUse: "malformed_tool_use",
  ModelContextWindowExceeded: "model_context_window_exceeded",
} as const;
export type StopReason = (typeof StopReason)[keyof typeof StopReason] | (string & {});

export const stopReasonSchema: EnumSchema<StopReason> = s.enumOf<StopReason>(StopReason);
