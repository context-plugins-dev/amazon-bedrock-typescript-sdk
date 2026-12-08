import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type MemoryRecordLeftExpression = {
  /** The metadata key to filter on. */
  metadataKey?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memoryRecordLeftExpressionSchema: Schema<MemoryRecordLeftExpression> =
  s.object<MemoryRecordLeftExpression>(
    {
      metadataKey: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
