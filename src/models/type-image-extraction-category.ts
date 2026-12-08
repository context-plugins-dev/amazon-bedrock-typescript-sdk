import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeImageExtractionCategory = {
  ContentModeration: "CONTENT_MODERATION",
  TextDetection: "TEXT_DETECTION",
  Logos: "LOGOS",
} as const;
export type TypeImageExtractionCategory =
  | (typeof TypeImageExtractionCategory)[keyof typeof TypeImageExtractionCategory]
  | (string & {});

export const typeImageExtractionCategorySchema: EnumSchema<TypeImageExtractionCategory> =
  s.enumOf<TypeImageExtractionCategory>(TypeImageExtractionCategory);
