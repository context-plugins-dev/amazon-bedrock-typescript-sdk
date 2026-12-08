import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commitmentDurationProvisionedModelSummarySchema,
  type CommitmentDurationProvisionedModelSummary,
} from "./commitment-duration-provisioned-model-summary.js";
import {
  statusAmazonBedrockProvisionedModelThroughputApiSchema,
  type StatusAmazonBedrockProvisionedModelThroughputApi,
} from "./status-amazon-bedrock-provisioned-model-throughput-api.js";

export type ProvisionedModelSummary = {
  /** The name of the Provisioned Throughput. */
  provisionedModelName: string;
  /** The Amazon Resource Name (ARN) of the Provisioned Throughput. */
  provisionedModelArn: string;
  /** The Amazon Resource Name (ARN) of the model associated with the Provisioned Throughput. */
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
  /** The number of model units allocated to the Provisioned Throughput. */
  modelUnits: number;
  /** The number of model units that was requested to be allocated to the Provisioned Throughput. */
  desiredModelUnits: number;
  /** The status of the Provisioned Throughput. */
  status: StatusAmazonBedrockProvisionedModelThroughputApi;
  /** The duration for which the Provisioned Throughput was committed. */
  commitmentDuration?: CommitmentDurationProvisionedModelSummary;
  /** The timestamp for when the commitment term of the Provisioned Throughput expires. */
  commitmentExpirationTime?: Date;
  /** The time that the Provisioned Throughput was created. */
  creationTime: Date;
  /** The time that the Provisioned Throughput was last modified. */
  lastModifiedTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const provisionedModelSummarySchema: Schema<ProvisionedModelSummary> =
  s.object<ProvisionedModelSummary>(
    {
      provisionedModelName: s.string(),
      provisionedModelArn: s.string(),
      modelArn: s.string(),
      desiredModelArn: s.string(),
      foundationModelArn: s.string(),
      modelUnits: s.int(),
      desiredModelUnits: s.int(),
      status: statusAmazonBedrockProvisionedModelThroughputApiSchema,
      commitmentDuration: s.optional(s.lazy(() => commitmentDurationProvisionedModelSummarySchema)),
      commitmentExpirationTime: s.optional(s.dateTime()),
      creationTime: s.dateTime(),
      lastModifiedTime: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
