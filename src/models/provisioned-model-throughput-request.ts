import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commitmentDurationProvisionedModelThroughputRequestSchema,
  type CommitmentDurationProvisionedModelThroughputRequest,
} from "./commitment-duration-provisioned-model-throughput-request.js";
import { tagSchema, type Tag } from "./tag.js";

export type ProvisionedModelThroughputRequest = {
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If this token matches a previous request, Amazon Bedrock ignores the request, but does
   * not return an error. For more information, see Ensuring idempotency in the Amazon S3 User
   * Guide.
   */
  clientRequestToken?: string;
  /**
   * Number of model units to allocate. A model unit delivers a specific throughput level for the
   * specified model. The throughput level of a model unit specifies the total number of input and
   * output tokens that it can process and generate within a span of one minute. By default, your
   * account has no model units for purchasing Provisioned Throughputs with commitment. You must
   * first visit the Amazon Web Services support center to request MUs. For model unit quotas, see
   * Provisioned Throughput quotas in the Amazon Bedrock User Guide. For more information about what
   * an MU specifies, contact your Amazon W
   */
  modelUnits: number;
  /** The name for this Provisioned Throughput. */
  provisionedModelName: string;
  /**
   * The Amazon Resource Name (ARN) or name of the model to associate with this Provisioned
   * Throughput. For a list of models for which you can purchase Provisioned Throughput, see Amazon
   * Bedrock model IDs for purchasing Provisioned Throughput in the Amazon Bedrock User Guide.
   */
  modelId: string;
  /**
   * The commitment duration requested for the Provisioned Throughput. Billing occurs hourly and is
   * discounted for longer commitment terms. To request a no-commit Provisioned Throughput, omit
   * this field. Custom models support all levels of commitment. To see which base models support no
   * commitment, see Supported regions and models for Provisioned Throughput in the Amazon Bedrock
   * User Guide
   */
  commitmentDuration?: CommitmentDurationProvisionedModelThroughputRequest;
  /** Tags to associate with this Provisioned Throughput. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const provisionedModelThroughputRequestSchema: Schema<ProvisionedModelThroughputRequest> =
  s.object<ProvisionedModelThroughputRequest>(
    {
      clientRequestToken: s.optional(s.string()),
      modelUnits: s.int(),
      provisionedModelName: s.string(),
      modelId: s.string(),
      commitmentDuration: s.optional(s.lazy(() => commitmentDurationProvisionedModelThroughputRequestSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  );
