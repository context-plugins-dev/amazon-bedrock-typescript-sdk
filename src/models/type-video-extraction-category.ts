import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeVideoExtractionCategory = {
  ContentModeration: "CONTENT_MODERATION",
  TextDetection: "TEXT_DETECTION",
  Transcript: "TRANSCRIPT",
  Logos: "LOGOS",
} as const;
export type TypeVideoExtractionCategory =
  | (typeof TypeVideoExtractionCategory)[keyof typeof TypeVideoExtractionCategory]
  | (string & {});

export const typeVideoExtractionCategorySchema: EnumSchema<TypeVideoExtractionCategory> =
  s.enumOf<TypeVideoExtractionCategory>(TypeVideoExtractionCategory);
