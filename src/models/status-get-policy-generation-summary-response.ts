import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the policy generation request. */
export const StatusGetPolicyGenerationSummaryResponse = {
  Generating: "GENERATING",
  Generated: "GENERATED",
  GenerateFailed: "GENERATE_FAILED",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusGetPolicyGenerationSummaryResponse =
  | (typeof StatusGetPolicyGenerationSummaryResponse)[keyof typeof StatusGetPolicyGenerationSummaryResponse]
  | (string & {});

export const statusGetPolicyGenerationSummaryResponseSchema: EnumSchema<StatusGetPolicyGenerationSummaryResponse> =
  s.enumOf<StatusGetPolicyGenerationSummaryResponse>(StatusGetPolicyGenerationSummaryResponse);
