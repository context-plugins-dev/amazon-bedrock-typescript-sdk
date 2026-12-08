import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  openSearchServerlessFieldMappingSchema,
  type OpenSearchServerlessFieldMapping,
} from "./open-search-serverless-field-mapping.js";

export type OpenSearchServerlessConfiguration = {
  /** The Amazon Resource Name (ARN) of the OpenSearch Service vector store. */
  collectionArn: string;
  /** The name of the vector store. */
  vectorIndexName: string;
  fieldMapping: OpenSearchServerlessFieldMapping;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const openSearchServerlessConfigurationSchema: Schema<OpenSearchServerlessConfiguration> =
  s.object<OpenSearchServerlessConfiguration>(
    {
      collectionArn: s.string(),
      vectorIndexName: s.string(),
      fieldMapping: openSearchServerlessFieldMappingSchema,
    },
    { additionalProperties: s.json() },
  );
