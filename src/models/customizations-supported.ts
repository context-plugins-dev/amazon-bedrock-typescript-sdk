import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const CustomizationsSupported = {
  FineTuning: "FINE_TUNING",
  ContinuedPreTraining: "CONTINUED_PRE_TRAINING",
  Distillation: "DISTILLATION",
} as const;
export type CustomizationsSupported =
  | (typeof CustomizationsSupported)[keyof typeof CustomizationsSupported]
  | (string & {});

export const customizationsSupportedSchema: EnumSchema<CustomizationsSupported> =
  s.enumOf<CustomizationsSupported>(CustomizationsSupported);
