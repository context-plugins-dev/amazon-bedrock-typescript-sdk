import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether to override the default parser Lambda function when parsing the raw foundation
 * model output in the part of the agent sequence defined by the promptType. If you set the field as
 * OVERRIDDEN, the overrideLambda field in the PromptOverrideConfiguration must be specified with
 * the ARN of a Lambda function.
 */
export const ParserMode = {
  Default: "DEFAULT",
  Overridden: "OVERRIDDEN",
} as const;
export type ParserMode = (typeof ParserMode)[keyof typeof ParserMode] | (string & {});

export const parserModeSchema: EnumSchema<ParserMode> = s.enumOf<ParserMode>(ParserMode);
