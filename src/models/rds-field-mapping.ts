import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RdsFieldMapping = {
  /** The name of the field in which Amazon Bedrock stores the ID for each entry. */
  primaryKeyField: string;
  /**
   * The name of the field in which Amazon Bedrock stores the vector embeddings for your data
   * sources.
   */
  vectorField: string;
  /**
   * The name of the field in which Amazon Bedrock stores the raw text from your data. The text is
   * split according to the chunking strategy you choose.
   */
  textField: string;
  /** The name of the field in which Amazon Bedrock stores metadata about the vector store. */
  metadataField: string;
  /**
   * Provide a name for the universal metadata field where Amazon Bedrock will store any custom
   * metadata from your data source.
   */
  customMetadataField?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rdsFieldMappingSchema: Schema<RdsFieldMapping> = s.object<RdsFieldMapping>(
  {
    primaryKeyField: s.string(),
    vectorField: s.string(),
    textField: s.string(),
    metadataField: s.string(),
    customMetadataField: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
