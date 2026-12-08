import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { memoryRecordDeleteInputSchema, type MemoryRecordDeleteInput } from "./memory-record-delete-input.js";

export type MemoriesMemoryRecordsBatchDeleteRequest = {
  /** A list of memory record deletion inputs to be processed in the batch operation. */
  records: MemoryRecordDeleteInput[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memoriesMemoryRecordsBatchDeleteRequestSchema: Schema<MemoriesMemoryRecordsBatchDeleteRequest> =
  s.object<MemoriesMemoryRecordsBatchDeleteRequest>(
    {
      records: s.array(s.lazy(() => memoryRecordDeleteInputSchema)),
    },
    { additionalProperties: s.json() },
  );
