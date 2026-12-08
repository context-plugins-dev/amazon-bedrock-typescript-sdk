import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metadataSchemaEntrySchema, type MetadataSchemaEntry } from "./metadata-schema-entry.js";

export type MemoryRecordSchema = {
  /** The metadata field definitions for this strategy. */
  metadataSchema?: MetadataSchemaEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memoryRecordSchemaSchema: Schema<MemoryRecordSchema> = s.object<MemoryRecordSchema>(
  {
    metadataSchema: s.optional(s.array(s.lazy(() => metadataSchemaEntrySchema))),
  },
  { additionalProperties: s.json() },
);
