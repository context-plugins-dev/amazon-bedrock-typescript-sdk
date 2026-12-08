import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { memoryRecordSchema, type MemoryRecord } from "./memory-record.js";

export type GetMemoryRecordOutput = {
  memoryRecord: MemoryRecord;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getMemoryRecordOutputSchema: Schema<GetMemoryRecordOutput> = s.object<GetMemoryRecordOutput>(
  {
    memoryRecord: memoryRecordSchema,
  },
  { additionalProperties: s.json() },
);
