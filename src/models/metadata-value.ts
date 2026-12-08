import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type MetadataValue = {
  /** Value associated with the eventMetadata key. */
  stringValue?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metadataValueSchema: Schema<MetadataValue> = s.object<MetadataValue>(
  {
    stringValue: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
