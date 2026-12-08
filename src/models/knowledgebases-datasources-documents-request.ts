import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { knowledgeBaseDocumentSchema, type KnowledgeBaseDocument } from "./knowledge-base-document.js";

export type KnowledgebasesDatasourcesDocumentsRequest = {
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If this token matches a previous request, Amazon Bedrock ignores the request, but does
   * not return an error. For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /** A list of objects, each of which contains information about the documents to add. */
  documents: KnowledgeBaseDocument[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const knowledgebasesDatasourcesDocumentsRequestSchema: Schema<KnowledgebasesDatasourcesDocumentsRequest> =
  s.object<KnowledgebasesDatasourcesDocumentsRequest>(
    {
      clientToken: s.optional(s.string()),
      documents: s.array(s.lazy(() => knowledgeBaseDocumentSchema)),
    },
    { additionalProperties: s.json() },
  );
