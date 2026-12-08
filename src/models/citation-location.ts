import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { documentCharLocationSchema, type DocumentCharLocation } from "./document-char-location.js";
import { documentChunkLocationSchema, type DocumentChunkLocation } from "./document-chunk-location.js";
import { documentPageLocationSchema, type DocumentPageLocation } from "./document-page-location.js";
import { searchResultLocationSchema, type SearchResultLocation } from "./search-result-location.js";
import { webLocationSchema, type WebLocation } from "./web-location.js";

/** Exactly one member is set. */
export type CitationLocation = {
  web?: WebLocation;
  documentChar?: DocumentCharLocation;
  documentPage?: DocumentPageLocation;
  documentChunk?: DocumentChunkLocation;
  searchResultLocation?: SearchResultLocation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const citationLocationSchema: Schema<CitationLocation> = s.object<CitationLocation>(
  {
    web: s.optional(s.lazy(() => webLocationSchema)),
    documentChar: s.optional(s.lazy(() => documentCharLocationSchema)),
    documentPage: s.optional(s.lazy(() => documentPageLocationSchema)),
    documentChunk: s.optional(s.lazy(() => documentChunkLocationSchema)),
    searchResultLocation: s.optional(s.lazy(() => searchResultLocationSchema)),
  },
  { additionalProperties: s.json() },
);
