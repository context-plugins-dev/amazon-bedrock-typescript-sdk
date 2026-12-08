import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { videoBoundingBoxSchema, type VideoBoundingBox } from "./video-bounding-box.js";
import { videoExtractionCategorySchema, type VideoExtractionCategory } from "./video-extraction-category.js";

export type VideoStandardExtraction = {
  category: VideoExtractionCategory;
  boundingBox: VideoBoundingBox;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const videoStandardExtractionSchema: Schema<VideoStandardExtraction> =
  s.object<VideoStandardExtraction>(
    {
      category: videoExtractionCategorySchema,
      boundingBox: videoBoundingBoxSchema,
    },
    { additionalProperties: s.json() },
  );
