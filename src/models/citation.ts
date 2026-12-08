import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { citationLocationSchema, type CitationLocation } from "./citation-location.js";
import { citationSourceContentSchema, type CitationSourceContent } from "./citation-source-content.js";

export type Citation = {
  /** The title or identifier of the source document being cited. */
  title?: string;
  /** The source from the original search result that provided the cited content. */
  source?: string;
  /**
   * The specific content from the source document that was referenced or cited in the generated
   * response.
   */
  sourceContent?: CitationSourceContent[];
  /** Exactly one member is set. */
  location?: CitationLocation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const citationSchema: Schema<Citation> = s.object<Citation>(
  {
    title: s.optional(s.string()),
    source: s.optional(s.string()),
    sourceContent: s.optional(s.array(s.lazy(() => citationSourceContentSchema))),
    location: s.optional(s.lazy(() => citationLocationSchema)),
  },
  { additionalProperties: s.json() },
);
