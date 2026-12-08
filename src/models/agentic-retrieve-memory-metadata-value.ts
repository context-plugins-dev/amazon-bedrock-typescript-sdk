import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type AgenticRetrieveMemoryMetadataValue = {
  /** A string value. */
  stringValue?: string;
  /** A numeric value. */
  numberValue?: number;
  /** A list of string values. */
  stringListValue?: string[];
  /** A timestamp value in ISO 8601 UTC format. */
  dateTimeValue?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agenticRetrieveMemoryMetadataValueSchema: Schema<AgenticRetrieveMemoryMetadataValue> =
  s.object<AgenticRetrieveMemoryMetadataValue>(
    {
      stringValue: s.optional(s.string()),
      numberValue: s.optional(s.float64()),
      stringListValue: s.optional(s.array(s.string())),
      dateTimeValue: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
