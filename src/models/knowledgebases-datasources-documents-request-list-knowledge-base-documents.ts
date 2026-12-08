import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KnowledgebasesDatasourcesDocumentsRequestListKnowledgeBaseDocuments = {
  /**
   * The maximum number of results to return in the response. If the total number of results is
   * greater than this value, use the token returned in the response in the nextToken field when
   * making another request to return the next batch of results.
   */
  maxResults?: number;
  /**
   * If the total number of results is greater than the maxResults value provided in the request,
   * enter the token returned in the nextToken field in the response in this field to return the
   * next batch of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const knowledgebasesDatasourcesDocumentsRequestListKnowledgeBaseDocumentsSchema: Schema<KnowledgebasesDatasourcesDocumentsRequestListKnowledgeBaseDocuments> =
  s.object<KnowledgebasesDatasourcesDocumentsRequestListKnowledgeBaseDocuments>(
    {
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
