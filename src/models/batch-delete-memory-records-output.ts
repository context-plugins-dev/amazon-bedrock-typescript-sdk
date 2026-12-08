import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { memoryRecordOutputSchema, type MemoryRecordOutput } from "./memory-record-output.js";

export type BatchDeleteMemoryRecordsOutput = {
  /** A list of memory records that were successfully deleted during the batch operation. */
  successfulRecords: MemoryRecordOutput[];
  /**
   * A list of memory records that failed to be deleted, including error details for each failure.
   */
  failedRecords: MemoryRecordOutput[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDeleteMemoryRecordsOutputSchema: Schema<BatchDeleteMemoryRecordsOutput> =
  s.object<BatchDeleteMemoryRecordsOutput>(
    {
      successfulRecords: s.array(s.lazy(() => memoryRecordOutputSchema)),
      failedRecords: s.array(s.lazy(() => memoryRecordOutputSchema)),
    },
    { additionalProperties: s.json() },
  );
