import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The MetadataValueType. */
export const TypeMetadataSchemaEntry = {
  String: "STRING",
  Stringlist: "STRINGLIST",
  Number: "NUMBER",
} as const;
export type TypeMetadataSchemaEntry =
  | (typeof TypeMetadataSchemaEntry)[keyof typeof TypeMetadataSchemaEntry]
  | (string & {});

export const typeMetadataSchemaEntrySchema: EnumSchema<TypeMetadataSchemaEntry> =
  s.enumOf<TypeMetadataSchemaEntry>(TypeMetadataSchemaEntry);
