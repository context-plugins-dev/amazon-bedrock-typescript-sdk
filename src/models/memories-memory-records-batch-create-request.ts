import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { memoryRecordCreateInputSchema, type MemoryRecordCreateInput } from "./memory-record-create-input.js";
import {
  recordExpirySpecificationSchema,
  type RecordExpirySpecification,
} from "./record-expiry-specification.js";

export type MemoriesMemoryRecordsBatchCreateRequest = {
  /** A list of memory record creation inputs to be processed in the batch operation. */
  records: MemoryRecordCreateInput[];
  /** A unique, case-sensitive identifier to ensure idempotent processing of the batch request. */
  clientToken?: string;
  /** Exactly one member is set. */
  recordExpirySpecification?: RecordExpirySpecification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memoriesMemoryRecordsBatchCreateRequestSchema: Schema<MemoriesMemoryRecordsBatchCreateRequest> =
  s.object<MemoriesMemoryRecordsBatchCreateRequest>(
    {
      records: s.array(s.lazy(() => memoryRecordCreateInputSchema)),
      clientToken: s.optional(s.string()),
      recordExpirySpecification: s.optional(s.lazy(() => recordExpirySpecificationSchema)),
    },
    { additionalProperties: s.json() },
  );
