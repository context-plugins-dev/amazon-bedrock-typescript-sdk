import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type CitationSourceContent = {
  /** The text content from the source document that is being cited. */
  text?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const citationSourceContentSchema: Schema<CitationSourceContent> = s.object<CitationSourceContent>(
  {
    text: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
