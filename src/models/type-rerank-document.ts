import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of document to rerank. */
export const TypeRerankDocument = {
  Text: "TEXT",
  Json: "JSON",
} as const;
export type TypeRerankDocument = (typeof TypeRerankDocument)[keyof typeof TypeRerankDocument] | (string & {});

export const typeRerankDocumentSchema: EnumSchema<TypeRerankDocument> =
  s.enumOf<TypeRerankDocument>(TypeRerankDocument);
