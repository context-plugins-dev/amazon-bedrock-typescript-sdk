import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ByInferenceType = {
  OnDemand: "ON_DEMAND",
  Provisioned: "PROVISIONED",
} as const;
export type ByInferenceType = (typeof ByInferenceType)[keyof typeof ByInferenceType] | (string & {});

export const byInferenceTypeSchema: EnumSchema<ByInferenceType> = s.enumOf<ByInferenceType>(ByInferenceType);
