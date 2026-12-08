import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonBedrockModelCopyJobsApiSchema,
  type StatusAmazonBedrockModelCopyJobsApi,
} from "./status-amazon-bedrock-model-copy-jobs-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type GetModelCopyJobResponse = {
  /** The Amazon Resource Name (ARN) of the model copy job. */
  jobArn: string;
  /** The status of the model copy job. */
  status: StatusAmazonBedrockModelCopyJobsApi;
  /** The time at which the model copy job was created. */
  creationTime: Date;
  /** The Amazon Resource Name (ARN) of the copied model. */
  targetModelArn: string;
  /** The name of the copied model. */
  targetModelName?: string;
  /** The unique identifier of the account that the model being copied originated from. */
  sourceAccountId: string;
  /** The Amazon Resource Name (ARN) of the original model being copied. */
  sourceModelArn: string;
  /** The Amazon Resource Name (ARN) of the KMS key encrypting the copied model. */
  targetModelKmsKeyArn?: string;
  /** The tags associated with the copied model. */
  targetModelTags?: Tag[];
  /** An error message for why the model copy job failed. */
  failureMessage?: string;
  /** The name of the original model being copied. */
  sourceModelName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getModelCopyJobResponseSchema: Schema<GetModelCopyJobResponse> =
  s.object<GetModelCopyJobResponse>(
    {
      jobArn: s.string(),
      status: statusAmazonBedrockModelCopyJobsApiSchema,
      creationTime: s.dateTime(),
      targetModelArn: s.string(),
      targetModelName: s.optional(s.string()),
      sourceAccountId: s.string(),
      sourceModelArn: s.string(),
      targetModelKmsKeyArn: s.optional(s.string()),
      targetModelTags: s.optional(s.array(s.lazy(() => tagSchema))),
      failureMessage: s.optional(s.string()),
      sourceModelName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
