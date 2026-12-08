import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type ModelCopyJobsRequest = {
  /** The Amazon Resource Name (ARN) of the model to be copied. */
  sourceModelArn: string;
  /** A name for the copied model. */
  targetModelName: string;
  /** The ARN of the KMS key that you use to encrypt the model copy. */
  modelKmsKeyId?: string;
  /**
   * Tags to associate with the target model. For more information, see Tag resources in the Amazon
   * Bedrock User Guide.
   */
  targetModelTags?: Tag[];
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If this token matches a previous request, Amazon Bedrock ignores the request, but does
   * not return an error. For more information, see Ensuring idempotency.
   */
  clientRequestToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modelCopyJobsRequestSchema: Schema<ModelCopyJobsRequest> = s.object<ModelCopyJobsRequest>(
  {
    sourceModelArn: s.string(),
    targetModelName: s.string(),
    modelKmsKeyId: s.optional(s.string()),
    targetModelTags: s.optional(s.array(s.lazy(() => tagSchema))),
    clientRequestToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
