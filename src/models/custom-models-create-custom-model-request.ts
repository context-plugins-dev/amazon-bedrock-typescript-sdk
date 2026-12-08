import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { customModelDataSourceSchema, type CustomModelDataSource } from "./custom-model-data-source.js";
import { modelDataSourceSchema, type ModelDataSource } from "./model-data-source.js";
import { tagSchema, type Tag } from "./tag.js";

export type CustomModelsCreateCustomModelRequest = {
  /** A unique name for the custom model. */
  modelName: string;
  /** Exactly one member is set. */
  modelSourceConfig?: ModelDataSource;
  /** Exactly one member is set. */
  customModelDataSource?: CustomModelDataSource;
  /**
   * The Amazon Resource Name (ARN) of the customer managed KMS key to encrypt the custom model. If
   * you don't provide a KMS key, Amazon Bedrock uses an Amazon Web Services-managed KMS key to
   * encrypt the model. If you provide a customer managed KMS key, your Amazon Bedrock service role
   * must have permissions to use it. For more information see Encryption of imported models.
   */
  modelKmsKeyArn?: string;
  /**
   * The Amazon Resource Name (ARN) of an IAM service role that Amazon Bedrock assumes to perform
   * tasks on your behalf. This role must have permissions to access the Amazon S3 bucket containing
   * your model artifacts and the KMS key (if specified). For more information, see Setting up an
   * IAM service role for importing models in the Amazon Bedrock User Guide. This field is required
   * when you use modelSourceConfig with an Amazon S3 data source. It is not required when you use
   * customModelDataSource with a model package ARN, because Amazon Bedrock uses its own credentials
   * to access the model artifacts.
   */
  roleArn?: string;
  /**
   * A list of key-value pairs to associate with the custom model resource. You can use these tags
   * to organize and identify your resources. For more information, see Tagging resources in the
   * Amazon Bedrock User Guide.
   */
  modelTags?: Tag[];
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If this token matches a previous request, Amazon Bedrock ignores the request, but does
   * not return an error. For more information, see Ensuring idempotency.
   */
  clientRequestToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customModelsCreateCustomModelRequestSchema: Schema<CustomModelsCreateCustomModelRequest> =
  s.object<CustomModelsCreateCustomModelRequest>(
    {
      modelName: s.string(),
      modelSourceConfig: s.optional(s.lazy(() => modelDataSourceSchema)),
      customModelDataSource: s.optional(s.lazy(() => customModelDataSourceSchema)),
      modelKmsKeyArn: s.optional(s.string()),
      roleArn: s.optional(s.string()),
      modelTags: s.optional(s.array(s.lazy(() => tagSchema))),
      clientRequestToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
