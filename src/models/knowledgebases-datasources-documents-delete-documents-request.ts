import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { documentIdentifierSchema, type DocumentIdentifier } from "./document-identifier.js";

export type KnowledgebasesDatasourcesDocumentsDeleteDocumentsRequest = {
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If this token matches a previous request, Amazon Bedrock ignores the request, but does
   * not return an error. For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /** A list of objects, each of which contains information to identify a document to delete. */
  documentIdentifiers: DocumentIdentifier[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const knowledgebasesDatasourcesDocumentsDeleteDocumentsRequestSchema: Schema<KnowledgebasesDatasourcesDocumentsDeleteDocumentsRequest> =
  s.object<KnowledgebasesDatasourcesDocumentsDeleteDocumentsRequest>(
    {
      clientToken: s.optional(s.string()),
      documentIdentifiers: s.array(s.lazy(() => documentIdentifierSchema)),
    },
    { additionalProperties: s.json() },
  );
