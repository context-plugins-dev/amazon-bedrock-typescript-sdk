import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of this policy generation request. */
export const StatusPolicyGeneration = {
  Generating: "GENERATING",
  Generated: "GENERATED",
  GenerateFailed: "GENERATE_FAILED",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusPolicyGeneration =
  | (typeof StatusPolicyGeneration)[keyof typeof StatusPolicyGeneration]
  | (string & {});

export const statusPolicyGenerationSchema: EnumSchema<StatusPolicyGeneration> =
  s.enumOf<StatusPolicyGeneration>(StatusPolicyGeneration);
