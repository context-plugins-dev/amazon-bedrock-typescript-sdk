import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  knowledgeBaseDocumentDetailSchema,
  type KnowledgeBaseDocumentDetail,
} from "./knowledge-base-document-detail.js";

export type DeleteKnowledgeBaseDocumentsResponse = {
  /**
   * A list of objects, each of which contains information about the documents that were deleted.
   */
  documentDetails?: KnowledgeBaseDocumentDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteKnowledgeBaseDocumentsResponseSchema: Schema<DeleteKnowledgeBaseDocumentsResponse> =
  s.object<DeleteKnowledgeBaseDocumentsResponse>(
    {
      documentDetails: s.optional(s.array(s.lazy(() => knowledgeBaseDocumentDetailSchema))),
    },
    { additionalProperties: s.json() },
  );
