import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DocumentPageLocation = {
  /** The index of the document within the array of documents provided in the request. */
  documentIndex?: number;
  /** The starting page number of the cited content within the document. */
  start?: number;
  /** The ending page number of the cited content within the document. */
  end?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const documentPageLocationSchema: Schema<DocumentPageLocation> = s.object<DocumentPageLocation>(
  {
    documentIndex: s.optional(s.int()),
    start: s.optional(s.int()),
    end: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
