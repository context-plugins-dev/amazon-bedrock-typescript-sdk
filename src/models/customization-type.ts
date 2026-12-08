import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether to carry out continued pre-training of a model or whether to fine-tune it. For
 * more information, see Custom models.
 */
export const CustomizationType = {
  FineTuning: "FINE_TUNING",
  ContinuedPreTraining: "CONTINUED_PRE_TRAINING",
  Distillation: "DISTILLATION",
  ReinforcementFineTuning: "REINFORCEMENT_FINE_TUNING",
  Imported: "IMPORTED",
} as const;
export type CustomizationType = (typeof CustomizationType)[keyof typeof CustomizationType] | (string & {});

export const customizationTypeSchema: EnumSchema<CustomizationType> =
  s.enumOf<CustomizationType>(CustomizationType);
