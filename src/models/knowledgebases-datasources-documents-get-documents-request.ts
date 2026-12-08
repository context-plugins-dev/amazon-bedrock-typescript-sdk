import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { documentIdentifierSchema, type DocumentIdentifier } from "./document-identifier.js";

export type KnowledgebasesDatasourcesDocumentsGetDocumentsRequest = {
  /**
   * A list of objects, each of which contains information to identify a document for which to
   * retrieve information.
   */
  documentIdentifiers: DocumentIdentifier[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const knowledgebasesDatasourcesDocumentsGetDocumentsRequestSchema: Schema<KnowledgebasesDatasourcesDocumentsGetDocumentsRequest> =
  s.object<KnowledgebasesDatasourcesDocumentsGetDocumentsRequest>(
    {
      documentIdentifiers: s.array(s.lazy(() => documentIdentifierSchema)),
    },
    { additionalProperties: s.json() },
  );
