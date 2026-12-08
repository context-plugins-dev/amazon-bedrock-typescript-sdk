import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The data type of the custom metadata field. Valid values are STRING and STRING_LIST. */
export const TypeMetadataConfiguration = {
  String: "STRING",
  StringList: "STRING_LIST",
} as const;
export type TypeMetadataConfiguration =
  | (typeof TypeMetadataConfiguration)[keyof typeof TypeMetadataConfiguration]
  | (string & {});

export const typeMetadataConfigurationSchema: EnumSchema<TypeMetadataConfiguration> =
  s.enumOf<TypeMetadataConfiguration>(TypeMetadataConfiguration);
