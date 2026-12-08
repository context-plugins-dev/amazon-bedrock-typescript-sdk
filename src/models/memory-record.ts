import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { memoryContentSchema, type MemoryContent } from "./memory-content.js";
import {
  memoryRecordMetadataValueSchema,
  type MemoryRecordMetadataValue,
} from "./memory-record-metadata-value.js";

export type MemoryRecord = {
  /** The unique identifier of the memory record. */
  memoryRecordId: string;
  /** Exactly one member is set. */
  content: MemoryContent;
  /** The identifier of the memory strategy associated with this record. */
  memoryStrategyId: string;
  /**
   * The namespaces associated with this memory record. Namespaces help organize and categorize
   * memory records.
   */
  namespaces: string[];
  /** The timestamp when the memory record was created. */
  createdAt: string;
  /**
   * The timestamp based on which the memory record was ingested. This reflects the time of the
   * source content that the record was derived from, which can differ from createdAt, the time the
   * record itself was written.
   */
  timestamp?: string;
  /** A map of metadata key-value pairs associated with a memory record. */
  metadata?: Record<string, MemoryRecordMetadataValue>;
  /**
   * The timestamp at which the memory record expires and becomes eligible for deletion. This value
   * is set when a record expiry (long-term memory time-to-live) applies to the record, either from
   * the strategy the record belongs to or from a record expiry provided on the batch request that
   * created or updated it. If the record has no expiry configured, this value is not present and
   * the record does not expire.
   */
  expiresAt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memoryRecordSchema: Schema<MemoryRecord> = s.object<MemoryRecord>(
  {
    memoryRecordId: s.string(),
    content: memoryContentSchema,
    memoryStrategyId: s.string(),
    namespaces: s.array(s.string()),
    createdAt: s.string(),
    timestamp: s.optional(s.string()),
    metadata: s.optional(
      s.record(
        s.string(),
        s.lazy(() => memoryRecordMetadataValueSchema),
      ),
    ),
    expiresAt: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
