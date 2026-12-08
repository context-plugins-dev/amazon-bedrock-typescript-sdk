import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The customization type. */
export const CustomizationTypeModelCustomizationJobsRequest = {
  FineTuning: "FINE_TUNING",
  ContinuedPreTraining: "CONTINUED_PRE_TRAINING",
  Distillation: "DISTILLATION",
  ReinforcementFineTuning: "REINFORCEMENT_FINE_TUNING",
  Imported: "IMPORTED",
} as const;
export type CustomizationTypeModelCustomizationJobsRequest =
  | (typeof CustomizationTypeModelCustomizationJobsRequest)[keyof typeof CustomizationTypeModelCustomizationJobsRequest]
  | (string & {});

export const customizationTypeModelCustomizationJobsRequestSchema: EnumSchema<CustomizationTypeModelCustomizationJobsRequest> =
  s.enumOf<CustomizationTypeModelCustomizationJobsRequest>(CustomizationTypeModelCustomizationJobsRequest);
