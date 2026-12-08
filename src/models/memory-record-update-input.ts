import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { memoryContentSchema, type MemoryContent } from "./memory-content.js";
import {
  memoryRecordMetadataValueSchema,
  type MemoryRecordMetadataValue,
} from "./memory-record-metadata-value.js";

export type MemoryRecordUpdateInput = {
  /** The unique ID of the memory record to be updated. */
  memoryRecordId: string;
  /** Time at which the memory record was updated */
  timestamp: string;
  /** Exactly one member is set. */
  content?: MemoryContent;
  /** The updated list of namespace identifiers for categorizing the memory record. */
  namespaces?: string[];
  /**
   * The namespaces of the source memory record being updated. This value is used for IAM condition
   * key authorization.
   */
  sourceNamespaces?: string[];
  /** The updated ID of the memory strategy that defines how this memory record is grouped. */
  memoryStrategyId?: string;
  /** Metadata key-value pairs to be stored with the memory record. */
  metadata?: Record<string, MemoryRecordMetadataValue>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memoryRecordUpdateInputSchema: Schema<MemoryRecordUpdateInput> =
  s.object<MemoryRecordUpdateInput>(
    {
      memoryRecordId: s.string(),
      timestamp: s.string(),
      content: s.optional(s.lazy(() => memoryContentSchema)),
      namespaces: s.optional(s.array(s.string())),
      sourceNamespaces: s.optional(s.array(s.string())),
      memoryStrategyId: s.optional(s.string()),
      metadata: s.optional(
        s.record(
          s.string(),
          s.lazy(() => memoryRecordMetadataValueSchema),
        ),
      ),
    },
    { additionalProperties: s.json() },
  );
