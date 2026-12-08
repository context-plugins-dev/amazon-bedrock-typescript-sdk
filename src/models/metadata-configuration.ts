import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { searchabilitySchema, type Searchability } from "./searchability.js";
import {
  typeMetadataConfigurationSchema,
  type TypeMetadataConfiguration,
} from "./type-metadata-configuration.js";

export type MetadataConfiguration = {
  /** The name of the custom metadata field. */
  name: string;
  /** The data type of the custom metadata field. Valid values are STRING and STRING_LIST. */
  type: TypeMetadataConfiguration;
  /**
   * Specifies whether the custom metadata field is searchable. Valid values: ENABLED – The field is
   * searchable. DISABLED – The field is not searchable.
   */
  searchability: Searchability;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metadataConfigurationSchema: Schema<MetadataConfiguration> = s.object<MetadataConfiguration>(
  {
    name: s.string(),
    type: typeMetadataConfigurationSchema,
    searchability: searchabilitySchema,
  },
  { additionalProperties: s.json() },
);
