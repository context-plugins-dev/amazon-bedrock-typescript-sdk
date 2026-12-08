import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { retrievalResultContentSchema, type RetrievalResultContent } from "./retrieval-result-content.js";
import { retrievalResultLocationSchema, type RetrievalResultLocation } from "./retrieval-result-location.js";

export type RetrievedReference = {
  content?: RetrievalResultContent;
  location?: RetrievalResultLocation;
  /**
   * Contains metadata attributes and their values for the file in the data source. For more
   * information, see Metadata and filtering.
   */
  metadata?: Record<string, Record<string, unknown>>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retrievedReferenceSchema: Schema<RetrievedReference> = s.object<RetrievedReference>(
  {
    content: s.optional(s.lazy(() => retrievalResultContentSchema)),
    location: s.optional(s.lazy(() => retrievalResultLocationSchema)),
    metadata: s.optional(s.record(s.string(), s.record(s.string(), s.unknown()))),
  },
  { additionalProperties: s.json() },
);
