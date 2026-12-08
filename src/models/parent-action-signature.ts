import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If this field is set as AMAZON.UserInput, the agent can request the user for additional
 * information when trying to complete a task. The description, apiSchema, and actionGroupExecutor
 * fields must be blank for this action group. During orchestration, if the agent determines that it
 * needs to invoke an API in an action group, but doesn't have enough information to complete the
 * API request, it will invoke this action group instead and return an Observation reprompting the
 * user for more information.
 */
export const ParentActionSignature = {
  AmazonUserInput: "AMAZON.UserInput",
  AmazonCodeInterpreter: "AMAZON.CodeInterpreter",
  AnthropicComputer: "ANTHROPIC.Computer",
  AnthropicBash: "ANTHROPIC.Bash",
  AnthropicTextEditor: "ANTHROPIC.TextEditor",
} as const;
export type ParentActionSignature =
  | (typeof ParentActionSignature)[keyof typeof ParentActionSignature]
  | (string & {});

export const parentActionSignatureSchema: EnumSchema<ParentActionSignature> =
  s.enumOf<ParentActionSignature>(ParentActionSignature);
