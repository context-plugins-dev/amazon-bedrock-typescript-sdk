import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3VectorsConfiguration = {
  /**
   * The Amazon Resource Name (ARN) of the S3 bucket where vector embeddings are stored. This bucket
   * contains the vector data used by the knowledge base.
   */
  vectorBucketArn?: string;
  /**
   * The Amazon Resource Name (ARN) of the vector index used for the knowledge base. This ARN
   * identifies the specific vector index resource within Amazon Bedrock.
   */
  indexArn?: string;
  /**
   * The name of the vector index used for the knowledge base. This name identifies the vector index
   * within the Amazon Bedrock service.
   */
  indexName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3VectorsConfigurationSchema: Schema<S3VectorsConfiguration> = s.object<S3VectorsConfiguration>(
  {
    vectorBucketArn: s.optional(s.string()),
    indexArn: s.optional(s.string()),
    indexName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
