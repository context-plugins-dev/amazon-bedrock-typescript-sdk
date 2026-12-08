import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { memoryRecordOutputSchema, type MemoryRecordOutput } from "./memory-record-output.js";

export type BatchCreateMemoryRecordsOutput = {
  /** A list of memory records that were successfully created during the batch operation. */
  successfulRecords: MemoryRecordOutput[];
  /**
   * A list of memory records that failed to be created, including error details for each failure.
   */
  failedRecords: MemoryRecordOutput[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchCreateMemoryRecordsOutputSchema: Schema<BatchCreateMemoryRecordsOutput> =
  s.object<BatchCreateMemoryRecordsOutput>(
    {
      successfulRecords: s.array(s.lazy(() => memoryRecordOutputSchema)),
      failedRecords: s.array(s.lazy(() => memoryRecordOutputSchema)),
    },
    { additionalProperties: s.json() },
  );
