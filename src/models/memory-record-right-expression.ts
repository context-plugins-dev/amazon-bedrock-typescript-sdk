import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  memoryRecordMetadataValueSchema,
  type MemoryRecordMetadataValue,
} from "./memory-record-metadata-value.js";

/** Exactly one member is set. */
export type MemoryRecordRightExpression = {
  /** Exactly one member is set. */
  metadataValue?: MemoryRecordMetadataValue;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memoryRecordRightExpressionSchema: Schema<MemoryRecordRightExpression> =
  s.object<MemoryRecordRightExpression>(
    {
      metadataValue: s.optional(s.lazy(() => memoryRecordMetadataValueSchema)),
    },
    { additionalProperties: s.json() },
  );
