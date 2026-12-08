import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { memoryContentSchema, type MemoryContent } from "./memory-content.js";
import {
  memoryRecordMetadataValueSchema,
  type MemoryRecordMetadataValue,
} from "./memory-record-metadata-value.js";

export type MemoryRecordCreateInput = {
  /** A client-provided identifier for tracking this specific record creation request. */
  requestIdentifier: string;
  /** A list of namespace identifiers that categorize or group the memory record. */
  namespaces: string[];
  /** Exactly one member is set. */
  content: MemoryContent;
  /** Time at which the memory record was created. */
  timestamp: string;
  /** The ID of the memory strategy that defines how this memory record is grouped. */
  memoryStrategyId?: string;
  /** Metadata key-value pairs to be stored with the memory record. */
  metadata?: Record<string, MemoryRecordMetadataValue>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memoryRecordCreateInputSchema: Schema<MemoryRecordCreateInput> =
  s.object<MemoryRecordCreateInput>(
    {
      requestIdentifier: s.string(),
      namespaces: s.array(s.string()),
      content: memoryContentSchema,
      timestamp: s.string(),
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
