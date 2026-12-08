import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ModelStatusListCustomModels = {
  Active: "Active",
  Creating: "Creating",
  Failed: "Failed",
} as const;
export type ModelStatusListCustomModels =
  | (typeof ModelStatusListCustomModels)[keyof typeof ModelStatusListCustomModels]
  | (string & {});

export const modelStatusListCustomModelsSchema: EnumSchema<ModelStatusListCustomModels> =
  s.enumOf<ModelStatusListCustomModels>(ModelStatusListCustomModels);
