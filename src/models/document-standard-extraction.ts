import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { documentBoundingBoxSchema, type DocumentBoundingBox } from "./document-bounding-box.js";
import {
  documentExtractionGranularitySchema,
  type DocumentExtractionGranularity,
} from "./document-extraction-granularity.js";

export type DocumentStandardExtraction = {
  granularity: DocumentExtractionGranularity;
  boundingBox: DocumentBoundingBox;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const documentStandardExtractionSchema: Schema<DocumentStandardExtraction> =
  s.object<DocumentStandardExtraction>(
    {
      granularity: documentExtractionGranularitySchema,
      boundingBox: documentBoundingBoxSchema,
    },
    { additionalProperties: s.json() },
  );
