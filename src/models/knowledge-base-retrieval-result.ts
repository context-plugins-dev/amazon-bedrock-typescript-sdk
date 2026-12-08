import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { retrievalResultContentSchema, type RetrievalResultContent } from "./retrieval-result-content.js";
import { retrievalResultLocationSchema, type RetrievalResultLocation } from "./retrieval-result-location.js";

export type KnowledgeBaseRetrievalResult = {
  content: RetrievalResultContent;
  location?: RetrievalResultLocation;
  /** The level of relevance of the result to the query. */
  score?: number;
  /**
   * Contains metadata attributes and their values for the file in the data source. For more
   * information, see Metadata and filtering.
   */
  metadata?: Record<string, Record<string, unknown>>;
  /**
   * The unique identifier of the document. Use with GetDocumentContent to retrieve the full
   * document.
   */
  documentId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const knowledgeBaseRetrievalResultSchema: Schema<KnowledgeBaseRetrievalResult> =
  s.object<KnowledgeBaseRetrievalResult>(
    {
      content: retrievalResultContentSchema,
      location: s.optional(s.lazy(() => retrievalResultLocationSchema)),
      score: s.optional(s.float64()),
      metadata: s.optional(s.record(s.string(), s.record(s.string(), s.unknown()))),
      documentId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
