import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of this policy generation request. */
export const StatusPolicyGenerationSummary = {
  Generating: "GENERATING",
  Generated: "GENERATED",
  GenerateFailed: "GENERATE_FAILED",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusPolicyGenerationSummary =
  | (typeof StatusPolicyGenerationSummary)[keyof typeof StatusPolicyGenerationSummary]
  | (string & {});

export const statusPolicyGenerationSummarySchema: EnumSchema<StatusPolicyGenerationSummary> =
  s.enumOf<StatusPolicyGenerationSummary>(StatusPolicyGenerationSummary);
