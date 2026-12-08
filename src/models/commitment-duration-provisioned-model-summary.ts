import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The duration for which the Provisioned Throughput was committed. */
export const CommitmentDurationProvisionedModelSummary = {
  OneMonth: "OneMonth",
  SixMonths: "SixMonths",
} as const;
export type CommitmentDurationProvisionedModelSummary =
  | (typeof CommitmentDurationProvisionedModelSummary)[keyof typeof CommitmentDurationProvisionedModelSummary]
  | (string & {});

export const commitmentDurationProvisionedModelSummarySchema: EnumSchema<CommitmentDurationProvisionedModelSummary> =
  s.enumOf<CommitmentDurationProvisionedModelSummary>(CommitmentDurationProvisionedModelSummary);
