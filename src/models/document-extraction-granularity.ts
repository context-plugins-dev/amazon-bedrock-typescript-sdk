import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeDocumentExtractionGranularitySchema,
  type TypeDocumentExtractionGranularity,
} from "./type-document-extraction-granularity.js";

export type DocumentExtractionGranularity = {
  types?: TypeDocumentExtractionGranularity[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const documentExtractionGranularitySchema: Schema<DocumentExtractionGranularity> =
  s.object<DocumentExtractionGranularity>(
    {
      types: s.optional(s.array(s.lazy(() => typeDocumentExtractionGranularitySchema))),
    },
    { additionalProperties: s.json() },
  );
