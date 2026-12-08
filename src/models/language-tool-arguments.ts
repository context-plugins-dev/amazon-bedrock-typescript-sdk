import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The programming language of the code to execute. This tells the code interpreter which language
 * runtime to use for execution.
 */
export const LanguageToolArguments = {
  Python: "python",
  Javascript: "javascript",
  Typescript: "typescript",
} as const;
export type LanguageToolArguments =
  | (typeof LanguageToolArguments)[keyof typeof LanguageToolArguments]
  | (string & {});

export const languageToolArgumentsSchema: EnumSchema<LanguageToolArguments> =
  s.enumOf<LanguageToolArguments>(LanguageToolArguments);
