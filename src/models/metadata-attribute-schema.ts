import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeAmazonBedrockEvaluationJobsApiSchema,
  type TypeAmazonBedrockEvaluationJobsApi,
} from "./type-amazon-bedrock-evaluation-jobs-api.js";

export type MetadataAttributeSchema = {
  /**
   * The unique identifier for the metadata attribute. This key is used to reference the attribute
   * in filter expressions and reranking configurations.
   */
  key: string;
  /**
   * The data type of the metadata attribute. The type determines how the attribute can be used in
   * filter expressions and reranking.
   */
  type: TypeAmazonBedrockEvaluationJobsApi;
  /**
   * An optional description of the metadata attribute that provides additional context about its
   * purpose and usage.
   */
  description: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metadataAttributeSchemaSchema: Schema<MetadataAttributeSchema> =
  s.object<MetadataAttributeSchema>(
    {
      key: s.string(),
      type: typeAmazonBedrockEvaluationJobsApiSchema,
      description: s.string(),
    },
    { additionalProperties: s.json() },
  );
