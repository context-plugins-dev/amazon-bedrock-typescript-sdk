import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The initial status of the policy generation request. */
export const StatusStartPolicyGenerationResponse = {
  Generating: "GENERATING",
  Generated: "GENERATED",
  GenerateFailed: "GENERATE_FAILED",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusStartPolicyGenerationResponse =
  | (typeof StatusStartPolicyGenerationResponse)[keyof typeof StatusStartPolicyGenerationResponse]
  | (string & {});

export const statusStartPolicyGenerationResponseSchema: EnumSchema<StatusStartPolicyGenerationResponse> =
  s.enumOf<StatusStartPolicyGenerationResponse>(StatusStartPolicyGenerationResponse);
