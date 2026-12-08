import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The reason the agent stopped generating. */
export const StopReasonAmazonBedrockHarnessesApi = {
  EndTurn: "end_turn",
  ToolUse: "tool_use",
  ToolResult: "tool_result",
  MaxTokens: "max_tokens",
  StopSequence: "stop_sequence",
  ContentFiltered: "content_filtered",
  MalformedModelOutput: "malformed_model_output",
  MalformedToolUse: "malformed_tool_use",
  Interrupted: "interrupted",
  PartialTurn: "partial_turn",
  ModelContextWindowExceeded: "model_context_window_exceeded",
  MaxIterationsExceeded: "max_iterations_exceeded",
  MaxOutputTokensExceeded: "max_output_tokens_exceeded",
  TimeoutExceeded: "timeout_exceeded",
  HookStopped: "hook_stopped",
} as const;
export type StopReasonAmazonBedrockHarnessesApi =
  | (typeof StopReasonAmazonBedrockHarnessesApi)[keyof typeof StopReasonAmazonBedrockHarnessesApi]
  | (string & {});

export const stopReasonAmazonBedrockHarnessesApiSchema: EnumSchema<StopReasonAmazonBedrockHarnessesApi> =
  s.enumOf<StopReasonAmazonBedrockHarnessesApi>(StopReasonAmazonBedrockHarnessesApi);
