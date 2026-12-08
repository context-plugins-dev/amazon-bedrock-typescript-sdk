import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeListInferenceProfiles = {
  SystemDefined: "SYSTEM_DEFINED",
  Application: "APPLICATION",
} as const;
export type TypeListInferenceProfiles =
  | (typeof TypeListInferenceProfiles)[keyof typeof TypeListInferenceProfiles]
  | (string & {});

export const typeListInferenceProfilesSchema: EnumSchema<TypeListInferenceProfiles> =
  s.enumOf<TypeListInferenceProfiles>(TypeListInferenceProfiles);
