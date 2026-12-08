import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IngestionJobStatistics = {
  /**
   * The total number of source documents that were scanned. Includes new, updated, and unchanged
   * documents.
   */
  numberOfDocumentsScanned?: string;
  /**
   * The total number of metadata files that were scanned. Includes new, updated, and unchanged
   * files.
   */
  numberOfMetadataDocumentsScanned?: string;
  /** The number of new source documents in the data source that were successfully indexed. */
  numberOfNewDocumentsIndexed?: string;
  /** The number of modified source documents in the data source that were successfully indexed. */
  numberOfModifiedDocumentsIndexed?: string;
  /** The number of metadata files that were updated or deleted. */
  numberOfMetadataDocumentsModified?: string;
  /** The number of source documents that were deleted. */
  numberOfDocumentsDeleted?: string;
  /** The number of source documents that failed to be ingested. */
  numberOfDocumentsFailed?: string;
  /** The number of source documents that were skipped during ingestion. */
  numberOfDocumentsSkipped?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ingestionJobStatisticsSchema: Schema<IngestionJobStatistics> = s.object<IngestionJobStatistics>(
  {
    numberOfDocumentsScanned: s.optional(s.string()),
    numberOfMetadataDocumentsScanned: s.optional(s.string()),
    numberOfNewDocumentsIndexed: s.optional(s.string()),
    numberOfModifiedDocumentsIndexed: s.optional(s.string()),
    numberOfMetadataDocumentsModified: s.optional(s.string()),
    numberOfDocumentsDeleted: s.optional(s.string()),
    numberOfDocumentsFailed: s.optional(s.string()),
    numberOfDocumentsSkipped: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
