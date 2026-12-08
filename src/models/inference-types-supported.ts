import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const InferenceTypesSupported = {
  OnDemand: "ON_DEMAND",
  Provisioned: "PROVISIONED",
} as const;
export type InferenceTypesSupported =
  | (typeof InferenceTypesSupported)[keyof typeof InferenceTypesSupported]
  | (string & {});

export const inferenceTypesSupportedSchema: EnumSchema<InferenceTypesSupported> =
  s.enumOf<InferenceTypesSupported>(InferenceTypesSupported);
