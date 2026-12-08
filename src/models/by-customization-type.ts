import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ByCustomizationType = {
  FineTuning: "FINE_TUNING",
  ContinuedPreTraining: "CONTINUED_PRE_TRAINING",
  Distillation: "DISTILLATION",
} as const;
export type ByCustomizationType =
  | (typeof ByCustomizationType)[keyof typeof ByCustomizationType]
  | (string & {});

export const byCustomizationTypeSchema: EnumSchema<ByCustomizationType> =
  s.enumOf<ByCustomizationType>(ByCustomizationType);
