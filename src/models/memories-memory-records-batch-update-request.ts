import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { memoryRecordUpdateInputSchema, type MemoryRecordUpdateInput } from "./memory-record-update-input.js";
import {
  recordExpirySpecificationSchema,
  type RecordExpirySpecification,
} from "./record-expiry-specification.js";

export type MemoriesMemoryRecordsBatchUpdateRequest = {
  /** A list of memory record update inputs to be processed in the batch operation. */
  records: MemoryRecordUpdateInput[];
  /** Exactly one member is set. */
  recordExpirySpecification?: RecordExpirySpecification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memoriesMemoryRecordsBatchUpdateRequestSchema: Schema<MemoriesMemoryRecordsBatchUpdateRequest> =
  s.object<MemoriesMemoryRecordsBatchUpdateRequest>(
    {
      records: s.array(s.lazy(() => memoryRecordUpdateInputSchema)),
      recordExpirySpecification: s.optional(s.lazy(() => recordExpirySpecificationSchema)),
    },
    { additionalProperties: s.json() },
  );
