import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rerankTextDocumentSchema, type RerankTextDocument } from "./rerank-text-document.js";
import { typeRerankDocumentSchema, type TypeRerankDocument } from "./type-rerank-document.js";

export type RerankDocument = {
  /** The type of document to rerank. */
  type: TypeRerankDocument;
  textDocument?: RerankTextDocument;
  /** Contains a JSON document to rerank. */
  jsonDocument?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rerankDocumentSchema: Schema<RerankDocument> = s.object<RerankDocument>(
  {
    type: typeRerankDocumentSchema,
    textDocument: s.optional(s.lazy(() => rerankTextDocumentSchema)),
    jsonDocument: s.optional(s.record(s.string(), s.unknown())),
  },
  { additionalProperties: s.json() },
);
