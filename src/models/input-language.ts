import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const InputLanguage = {
  En: "EN",
  De: "DE",
  Es: "ES",
  Fr: "FR",
  It: "IT",
  Pt: "PT",
  Ja: "JA",
  Ko: "KO",
  Cn: "CN",
  Tw: "TW",
  Hk: "HK",
} as const;
export type InputLanguage = (typeof InputLanguage)[keyof typeof InputLanguage] | (string & {});

export const inputLanguageSchema: EnumSchema<InputLanguage> = s.enumOf<InputLanguage>(InputLanguage);
