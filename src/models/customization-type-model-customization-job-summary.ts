import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether to carry out continued pre-training of a model or whether to fine-tune it. For
 * more information, see Custom models.
 */
export const CustomizationTypeModelCustomizationJobSummary = {
  FineTuning: "FINE_TUNING",
  ContinuedPreTraining: "CONTINUED_PRE_TRAINING",
  Distillation: "DISTILLATION",
  ReinforcementFineTuning: "REINFORCEMENT_FINE_TUNING",
  Imported: "IMPORTED",
} as const;
export type CustomizationTypeModelCustomizationJobSummary =
  | (typeof CustomizationTypeModelCustomizationJobSummary)[keyof typeof CustomizationTypeModelCustomizationJobSummary]
  | (string & {});

export const customizationTypeModelCustomizationJobSummarySchema: EnumSchema<CustomizationTypeModelCustomizationJobSummary> =
  s.enumOf<CustomizationTypeModelCustomizationJobSummary>(CustomizationTypeModelCustomizationJobSummary);
