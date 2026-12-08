import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MemoryRecordDeleteInput = {
  /** The unique ID of the memory record to be deleted. */
  memoryRecordId: string;
  /**
   * The namespace of the memory record being deleted. This value is used for IAM condition key
   * authorization.
   */
  namespace?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memoryRecordDeleteInputSchema: Schema<MemoryRecordDeleteInput> =
  s.object<MemoryRecordDeleteInput>(
    {
      memoryRecordId: s.string(),
      namespace: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
