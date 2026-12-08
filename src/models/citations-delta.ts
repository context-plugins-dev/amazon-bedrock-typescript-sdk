import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { citationLocationSchema, type CitationLocation } from "./citation-location.js";
import {
  citationSourceContentDeltaSchema,
  type CitationSourceContentDelta,
} from "./citation-source-content-delta.js";

export type CitationsDelta = {
  /** The title or identifier of the source document being cited. */
  title?: string;
  /** The source from the original search result that provided the cited content. */
  source?: string;
  /**
   * The specific content from the source document that was referenced or cited in the generated
   * response.
   */
  sourceContent?: CitationSourceContentDelta[];
  /** Exactly one member is set. */
  location?: CitationLocation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const citationsDeltaSchema: Schema<CitationsDelta> = s.object<CitationsDelta>(
  {
    title: s.optional(s.string()),
    source: s.optional(s.string()),
    sourceContent: s.optional(s.array(s.lazy(() => citationSourceContentDeltaSchema))),
    location: s.optional(s.lazy(() => citationLocationSchema)),
  },
  { additionalProperties: s.json() },
);
