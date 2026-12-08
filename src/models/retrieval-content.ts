import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RetrievalContent = {
  /** The binary content of the retrieved item. */
  byteContent?: string;
  /** The text content of the retrieved item. */
  text?: string;
  /** The MIME type of the retrieved content. */
  mimeType: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retrievalContentSchema: Schema<RetrievalContent> = s.object<RetrievalContent>(
  {
    byteContent: s.optional(s.string()),
    text: s.optional(s.string()),
    mimeType: s.string(),
  },
  { additionalProperties: s.json() },
);
