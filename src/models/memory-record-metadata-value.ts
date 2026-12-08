import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type MemoryRecordMetadataValue = {
  /** A string value. */
  stringValue?: string;
  /** A list of string values. */
  stringListValue?: string[];
  /** A numeric value. */
  numberValue?: number;
  /** A timestamp value in ISO 8601 UTC format. */
  dateTimeValue?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memoryRecordMetadataValueSchema: Schema<MemoryRecordMetadataValue> =
  s.object<MemoryRecordMetadataValue>(
    {
      stringValue: s.optional(s.string()),
      stringListValue: s.optional(s.array(s.string())),
      numberValue: s.optional(s.float64()),
      dateTimeValue: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
