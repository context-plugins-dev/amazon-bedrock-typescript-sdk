import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether to override the default prompt template for this promptType. Set this value to
 * OVERRIDDEN to use the prompt that you provide in the basePromptTemplate. If you leave it as
 * DEFAULT, the agent uses a default prompt template.
 */
export const PromptCreationMode = {
  Default: "DEFAULT",
  Overridden: "OVERRIDDEN",
} as const;
export type PromptCreationMode = (typeof PromptCreationMode)[keyof typeof PromptCreationMode] | (string & {});

export const promptCreationModeSchema: EnumSchema<PromptCreationMode> =
  s.enumOf<PromptCreationMode>(PromptCreationMode);
