import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether the default prompt template was OVERRIDDEN. If it was, the basePromptTemplate
 * that was set in the PromptOverrideConfiguration object when the agent was created or updated is
 * used instead.
 */
export const PromptCreationModeModelInvocationInput = {
  Default: "DEFAULT",
  Overridden: "OVERRIDDEN",
} as const;
export type PromptCreationModeModelInvocationInput =
  | (typeof PromptCreationModeModelInvocationInput)[keyof typeof PromptCreationModeModelInvocationInput]
  | (string & {});

export const promptCreationModeModelInvocationInputSchema: EnumSchema<PromptCreationModeModelInvocationInput> =
  s.enumOf<PromptCreationModeModelInvocationInput>(PromptCreationModeModelInvocationInput);
