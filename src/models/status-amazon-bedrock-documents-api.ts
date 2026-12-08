import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The ingestion status of the document. The following statuses are possible: STARTING – You
 * submitted the ingestion job containing the document. PENDING – The document is waiting to be
 * ingested. IN_PROGRESS – The document is being ingested. INDEXED – The document was successfully
 * indexed. PARTIALLY_INDEXED – The document was partially indexed. METADATA_PARTIALLY_INDEXED – You
 * submitted metadata for an existing document and it was partially indexed. METADATA_UPDATE_FAILED
 * – You submitted a metadata update for an existing document but it failed. FAILED – The document
 * failed to be ingested. NOT_FOU
 */
export const StatusAmazonBedrockDocumentsApi = {
  Indexed: "INDEXED",
  PartiallyIndexed: "PARTIALLY_INDEXED",
  Pending: "PENDING",
  Failed: "FAILED",
  MetadataPartiallyIndexed: "METADATA_PARTIALLY_INDEXED",
  MetadataUpdateFailed: "METADATA_UPDATE_FAILED",
  Ignored: "IGNORED",
  NotFound: "NOT_FOUND",
  Starting: "STARTING",
  InProgress: "IN_PROGRESS",
  Deleting: "DELETING",
  DeleteInProgress: "DELETE_IN_PROGRESS",
} as const;
export type StatusAmazonBedrockDocumentsApi =
  | (typeof StatusAmazonBedrockDocumentsApi)[keyof typeof StatusAmazonBedrockDocumentsApi]
  | (string & {});

export const statusAmazonBedrockDocumentsApiSchema: EnumSchema<StatusAmazonBedrockDocumentsApi> =
  s.enumOf<StatusAmazonBedrockDocumentsApi>(StatusAmazonBedrockDocumentsApi);
