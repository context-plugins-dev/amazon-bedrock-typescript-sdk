import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  citationGeneratedContentSchema,
  type CitationGeneratedContent,
} from "./citation-generated-content.js";
import { citationSchema, type Citation } from "./citation.js";

export type CitationsContentBlock = {
  /** The generated content that is supported by the associated citations. */
  content?: CitationGeneratedContent[];
  /**
   * An array of citations that reference the source documents used to generate the associated
   * content.
   */
  citations?: Citation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const citationsContentBlockSchema: Schema<CitationsContentBlock> = s.object<CitationsContentBlock>(
  {
    content: s.optional(s.array(s.lazy(() => citationGeneratedContentSchema))),
    citations: s.optional(s.array(s.lazy(() => citationSchema))),
  },
  { additionalProperties: s.json() },
);
