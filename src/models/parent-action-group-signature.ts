import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify a built-in or computer use action for this action group. If you specify a value, you must
 * leave the description, apiSchema, and actionGroupExecutor fields empty for this action group. To
 * allow your agent to request the user for additional information when trying to complete a task,
 * set this field to AMAZON.UserInput. To allow your agent to generate, run, and troubleshoot code
 * when trying to complete a task, set this field to AMAZON.CodeInterpreter. To allow your agent to
 * use an Anthropic computer use tool, specify one of the following values. Computer use is a new
 * Anthropic Claude mode
 */
export const ParentActionGroupSignature = {
  AmazonUserInput: "AMAZON.UserInput",
  AmazonCodeInterpreter: "AMAZON.CodeInterpreter",
  AnthropicComputer: "ANTHROPIC.Computer",
  AnthropicBash: "ANTHROPIC.Bash",
  AnthropicTextEditor: "ANTHROPIC.TextEditor",
} as const;
export type ParentActionGroupSignature =
  | (typeof ParentActionGroupSignature)[keyof typeof ParentActionGroupSignature]
  | (string & {});

export const parentActionGroupSignatureSchema: EnumSchema<ParentActionGroupSignature> =
  s.enumOf<ParentActionGroupSignature>(ParentActionGroupSignature);
