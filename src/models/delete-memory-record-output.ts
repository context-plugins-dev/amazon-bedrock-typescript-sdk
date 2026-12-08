import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteMemoryRecordOutput = {
  /** The identifier of the memory record that was deleted. */
  memoryRecordId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteMemoryRecordOutputSchema: Schema<DeleteMemoryRecordOutput> =
  s.object<DeleteMemoryRecordOutput>(
    {
      memoryRecordId: s.string(),
    },
    { additionalProperties: s.json() },
  );
