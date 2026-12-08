import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Commitment duration of the Provisioned Throughput. */
export const CommitmentDuration = {
  OneMonth: "OneMonth",
  SixMonths: "SixMonths",
} as const;
export type CommitmentDuration = (typeof CommitmentDuration)[keyof typeof CommitmentDuration] | (string & {});

export const commitmentDurationSchema: EnumSchema<CommitmentDuration> =
  s.enumOf<CommitmentDuration>(CommitmentDuration);
