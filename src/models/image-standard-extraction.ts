import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageBoundingBoxSchema, type ImageBoundingBox } from "./image-bounding-box.js";
import { imageExtractionCategorySchema, type ImageExtractionCategory } from "./image-extraction-category.js";

export type ImageStandardExtraction = {
  category: ImageExtractionCategory;
  boundingBox: ImageBoundingBox;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageStandardExtractionSchema: Schema<ImageStandardExtraction> =
  s.object<ImageStandardExtraction>(
    {
      category: imageExtractionCategorySchema,
      boundingBox: imageBoundingBoxSchema,
    },
    { additionalProperties: s.json() },
  );
