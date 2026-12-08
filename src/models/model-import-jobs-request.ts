import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modelDataSourceSchema, type ModelDataSource } from "./model-data-source.js";
import { tagSchema, type Tag } from "./tag.js";
import { vpcConfigSchema, type VpcConfig } from "./vpc-config.js";

export type ModelImportJobsRequest = {
  /** The name of the import job. */
  jobName: string;
  /** The name of the imported model. */
  importedModelName: string;
  /** The Amazon Resource Name (ARN) of the model import job. */
  roleArn: string;
  /** Exactly one member is set. */
  modelDataSource: ModelDataSource;
  /** Tags to attach to this import job. */
  jobTags?: Tag[];
  /** Tags to attach to the imported model. */
  importedModelTags?: Tag[];
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If this token matches a previous request, Amazon Bedrock ignores the request, but does
   * not return an error. For more information, see Ensuring idempotency.
   */
  clientRequestToken?: string;
  vpcConfig?: VpcConfig;
  /** The imported model is encrypted at rest using this key. */
  importedModelKmsKeyId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modelImportJobsRequestSchema: Schema<ModelImportJobsRequest> = s.object<ModelImportJobsRequest>(
  {
    jobName: s.string(),
    importedModelName: s.string(),
    roleArn: s.string(),
    modelDataSource: modelDataSourceSchema,
    jobTags: s.optional(s.array(s.lazy(() => tagSchema))),
    importedModelTags: s.optional(s.array(s.lazy(() => tagSchema))),
    clientRequestToken: s.optional(s.string()),
    vpcConfig: s.optional(s.lazy(() => vpcConfigSchema)),
    importedModelKmsKeyId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
