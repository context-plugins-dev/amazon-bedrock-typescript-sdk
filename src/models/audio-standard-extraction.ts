import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { audioExtractionCategorySchema, type AudioExtractionCategory } from "./audio-extraction-category.js";

export type AudioStandardExtraction = {
  category: AudioExtractionCategory;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const audioStandardExtractionSchema: Schema<AudioStandardExtraction> =
  s.object<AudioStandardExtraction>(
    {
      category: audioExtractionCategorySchema,
    },
    { additionalProperties: s.json() },
  );
