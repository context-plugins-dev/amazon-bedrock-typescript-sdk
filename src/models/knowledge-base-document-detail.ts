import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { documentIdentifierSchema, type DocumentIdentifier } from "./document-identifier.js";
import {
  statusAmazonBedrockDocumentsApiSchema,
  type StatusAmazonBedrockDocumentsApi,
} from "./status-amazon-bedrock-documents-api.js";

export type KnowledgeBaseDocumentDetail = {
  /** The identifier of the knowledge base that the document was ingested into or deleted from. */
  knowledgeBaseId: string;
  /**
   * The identifier of the data source connected to the knowledge base that the document was
   * ingested into or deleted from.
   */
  dataSourceId: string;
  /**
   * The ingestion status of the document. The following statuses are possible: STARTING – You
   * submitted the ingestion job containing the document. PENDING – The document is waiting to be
   * ingested. IN_PROGRESS – The document is being ingested. INDEXED – The document was successfully
   * indexed. PARTIALLY_INDEXED – The document was partially indexed. METADATA_PARTIALLY_INDEXED –
   * You submitted metadata for an existing document and it was partially indexed.
   * METADATA_UPDATE_FAILED – You submitted a metadata update for an existing document but it
   * failed. FAILED – The document failed to be ingested. NOT_FOU
   */
  status: StatusAmazonBedrockDocumentsApi;
  identifier: DocumentIdentifier;
  /** The reason for the status. Appears alongside the status IGNORED. */
  statusReason?: string;
  /** The date and time at which the document was last updated. */
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const knowledgeBaseDocumentDetailSchema: Schema<KnowledgeBaseDocumentDetail> =
  s.object<KnowledgeBaseDocumentDetail>(
    {
      knowledgeBaseId: s.string(),
      dataSourceId: s.string(),
      status: statusAmazonBedrockDocumentsApiSchema,
      identifier: documentIdentifierSchema,
      statusReason: s.optional(s.string()),
      updatedAt: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
