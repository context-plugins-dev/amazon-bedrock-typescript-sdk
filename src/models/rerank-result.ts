import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rerankDocumentSchema, type RerankDocument } from "./rerank-document.js";

export type RerankResult = {
  /** The original index of the document from the input sources array. */
  index: number;
  /** The relevance score of the document. */
  relevanceScore: number;
  document?: RerankDocument;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rerankResultSchema: Schema<RerankResult> = s.object<RerankResult>(
  {
    index: s.int(),
    relevanceScore: s.float64(),
    document: s.optional(s.lazy(() => rerankDocumentSchema)),
  },
  { additionalProperties: s.json() },
);
