import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { memoryContentSchema, type MemoryContent } from "./memory-content.js";
import {
  memoryRecordMetadataValueSchema,
  type MemoryRecordMetadataValue,
} from "./memory-record-metadata-value.js";

export type MemoryRecordSummary = {
  /** The unique identifier of the memory record. */
  memoryRecordId: string;
  /** Exactly one member is set. */
  content: MemoryContent;
  /** The identifier of the memory strategy associated with this record. */
  memoryStrategyId: string;
  /** The namespaces associated with this memory record. */
  namespaces: string[];
  /** The timestamp when the memory record was created. */
  createdAt: string;
  /**
   * The relevance score of the memory record when returned as part of a search result. Higher
   * values indicate greater relevance to the search query.
   */
  score?: number;
  /**
   * The timestamp based on which the memory record was ingested. This reflects the time of the
   * source content that the record was derived from, which can differ from createdAt, the time the
   * record itself was written.
   */
  timestamp?: string;
  /** A map of metadata key-value pairs associated with a memory record. */
  metadata?: Record<string, MemoryRecordMetadataValue>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memoryRecordSummarySchema: Schema<MemoryRecordSummary> = s.object<MemoryRecordSummary>(
  {
    memoryRecordId: s.string(),
    content: memoryContentSchema,
    memoryStrategyId: s.string(),
    namespaces: s.array(s.string()),
    createdAt: s.string(),
    score: s.optional(s.float64()),
    timestamp: s.optional(s.string()),
    metadata: s.optional(
      s.record(
        s.string(),
        s.lazy(() => memoryRecordMetadataValueSchema),
      ),
    ),
  },
  { additionalProperties: s.json() },
);
