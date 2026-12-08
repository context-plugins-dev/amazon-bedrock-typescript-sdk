import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KnowledgebasesDatasourcesGetIngestedDocumentAclRequest = {
  /**
   * The unique identifier of the document to retrieve the ingested access control list (ACL) for.
   */
  documentId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const knowledgebasesDatasourcesGetIngestedDocumentAclRequestSchema: Schema<KnowledgebasesDatasourcesGetIngestedDocumentAclRequest> =
  s.object<KnowledgebasesDatasourcesGetIngestedDocumentAclRequest>(
    {
      documentId: s.string(),
    },
    { additionalProperties: s.json() },
  );
