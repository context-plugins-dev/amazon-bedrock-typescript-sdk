import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const GenerativeOutputLanguage = {
  Default: "DEFAULT",
  En: "EN",
} as const;
export type GenerativeOutputLanguage =
  | (typeof GenerativeOutputLanguage)[keyof typeof GenerativeOutputLanguage]
  | (string & {});

export const generativeOutputLanguageSchema: EnumSchema<GenerativeOutputLanguage> =
  s.enumOf<GenerativeOutputLanguage>(GenerativeOutputLanguage);
