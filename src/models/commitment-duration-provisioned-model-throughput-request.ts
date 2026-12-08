import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The commitment duration requested for the Provisioned Throughput. Billing occurs hourly and is
 * discounted for longer commitment terms. To request a no-commit Provisioned Throughput, omit this
 * field. Custom models support all levels of commitment. To see which base models support no
 * commitment, see Supported regions and models for Provisioned Throughput in the Amazon Bedrock
 * User Guide
 */
export const CommitmentDurationProvisionedModelThroughputRequest = {
  OneMonth: "OneMonth",
  SixMonths: "SixMonths",
} as const;
export type CommitmentDurationProvisionedModelThroughputRequest =
  | (typeof CommitmentDurationProvisionedModelThroughputRequest)[keyof typeof CommitmentDurationProvisionedModelThroughputRequest]
  | (string & {});

export const commitmentDurationProvisionedModelThroughputRequestSchema: EnumSchema<CommitmentDurationProvisionedModelThroughputRequest> =
  s.enumOf<CommitmentDurationProvisionedModelThroughputRequest>(
    CommitmentDurationProvisionedModelThroughputRequest,
  );
