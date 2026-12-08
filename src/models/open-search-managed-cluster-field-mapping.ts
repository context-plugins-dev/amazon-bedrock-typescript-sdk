import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OpenSearchManagedClusterFieldMapping = {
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const openSearchManagedClusterFieldMappingSchema: Schema<OpenSearchManagedClusterFieldMapping> =
  s.object<OpenSearchManagedClusterFieldMapping>(
    {
      vectorField: s.string(),
      textField: s.string(),
      metadataField: s.string(),
    },
    { additionalProperties: s.json() },
  );
