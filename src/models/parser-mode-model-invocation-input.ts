import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether to override the default parser Lambda function when parsing the raw foundation
 * model output in the part of the agent sequence defined by the promptType.
 */
export const ParserModeModelInvocationInput = {
  Default: "DEFAULT",
  Overridden: "OVERRIDDEN",
} as const;
export type ParserModeModelInvocationInput =
  | (typeof ParserModeModelInvocationInput)[keyof typeof ParserModeModelInvocationInput]
  | (string & {});

export const parserModeModelInvocationInputSchema: EnumSchema<ParserModeModelInvocationInput> =
  s.enumOf<ParserModeModelInvocationInput>(ParserModeModelInvocationInput);
