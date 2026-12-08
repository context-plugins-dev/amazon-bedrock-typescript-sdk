import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of model customization. */
export const CustomizationTypeGetCustomModelResponse = {
  FineTuning: "FINE_TUNING",
  ContinuedPreTraining: "CONTINUED_PRE_TRAINING",
  Distillation: "DISTILLATION",
  ReinforcementFineTuning: "REINFORCEMENT_FINE_TUNING",
  Imported: "IMPORTED",
} as const;
export type CustomizationTypeGetCustomModelResponse =
  | (typeof CustomizationTypeGetCustomModelResponse)[keyof typeof CustomizationTypeGetCustomModelResponse]
  | (string & {});

export const customizationTypeGetCustomModelResponseSchema: EnumSchema<CustomizationTypeGetCustomModelResponse> =
  s.enumOf<CustomizationTypeGetCustomModelResponse>(CustomizationTypeGetCustomModelResponse);
