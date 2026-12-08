import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { commitmentDurationSchema, type CommitmentDuration } from "./commitment-duration.js";
import {
  statusAmazonBedrockProvisionedModelThroughputApiSchema,
  type StatusAmazonBedrockProvisionedModelThroughputApi,
} from "./status-amazon-bedrock-provisioned-model-throughput-api.js";

export type GetProvisionedModelThroughputResponse = {
  /** The number of model units allocated to this Provisioned Throughput. */
  modelUnits: number;
  /** The number of model units that was requested for this Provisioned Throughput. */
  desiredModelUnits: number;
  /** The name of the Provisioned Throughput. */
  provisionedModelName: string;
  /** The Amazon Resource Name (ARN) of the Provisioned Throughput. */
  provisionedModelArn: string;
  /** The Amazon Resource Name (ARN) of the model associated with this Provisioned Throughput. */
  modelArn: string;
  /**
   * The Amazon Resource Name (ARN) of the model requested to be associated to this Provisioned
   * Throughput. This value differs from the modelArn if updating hasn't completed.
   */
  desiredModelArn: string;
  /**
   * The Amazon Resource Name (ARN) of the base model for which the Provisioned Throughput was
   * created, or of the base model that the custom model for which the Provisioned Throughput was
   * created was customized.
   */
  foundationModelArn: string;
  /** The status of the Provisioned Throughput. */
  status: StatusAmazonBedrockProvisionedModelThroughputApi;
  /** The timestamp of the creation time for this Provisioned Throughput. */
  creationTime: Date;
  /** The timestamp of the last time that this Provisioned Throughput was modified. */
  lastModifiedTime: Date;
  /**
   * A failure message for any issues that occurred during creation, updating, or deletion of the
   * Provisioned Throughput.
   */
  failureMessage?: string;
  /** Commitment duration of the Provisioned Throughput. */
  commitmentDuration?: CommitmentDuration;
  /** The timestamp for when the commitment term for the Provisioned Throughput expires. */
  commitmentExpirationTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getProvisionedModelThroughputResponseSchema: Schema<GetProvisionedModelThroughputResponse> =
  s.object<GetProvisionedModelThroughputResponse>(
    {
      modelUnits: s.int(),
      desiredModelUnits: s.int(),
      provisionedModelName: s.string(),
      provisionedModelArn: s.string(),
      modelArn: s.string(),
      desiredModelArn: s.string(),
      foundationModelArn: s.string(),
      status: statusAmazonBedrockProvisionedModelThroughputApiSchema,
      creationTime: s.dateTime(),
      lastModifiedTime: s.dateTime(),
      failureMessage: s.optional(s.string()),
      commitmentDuration: s.optional(s.lazy(() => commitmentDurationSchema)),
      commitmentExpirationTime: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
