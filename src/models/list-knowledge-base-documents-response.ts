import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  knowledgeBaseDocumentDetailSchema,
  type KnowledgeBaseDocumentDetail,
} from "./knowledge-base-document-detail.js";

export type ListKnowledgeBaseDocumentsResponse = {
  /**
   * A list of objects, each of which contains information about the documents that were retrieved.
   */
  documentDetails: KnowledgeBaseDocumentDetail[];
  /**
   * If the total number of results is greater than the maxResults value provided in the request,
   * use this token when making another request in the nextToken field to return the next batch of
   * results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listKnowledgeBaseDocumentsResponseSchema: Schema<ListKnowledgeBaseDocumentsResponse> =
  s.object<ListKnowledgeBaseDocumentsResponse>(
    {
      documentDetails: s.array(s.lazy(() => knowledgeBaseDocumentDetailSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
