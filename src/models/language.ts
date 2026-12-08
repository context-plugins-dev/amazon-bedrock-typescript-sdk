import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Language = {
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
export type Language = (typeof Language)[keyof typeof Language] | (string & {});

export const languageSchema: EnumSchema<Language> = s.enumOf<Language>(Language);
