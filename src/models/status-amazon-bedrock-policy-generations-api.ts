import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the policy generation. This indicates whether the generation is in
 * progress, completed successfully, or failed during processing.
 */
export const StatusAmazonBedrockPolicyGenerationsApi = {
  Generating: "GENERATING",
  Generated: "GENERATED",
  GenerateFailed: "GENERATE_FAILED",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusAmazonBedrockPolicyGenerationsApi =
  | (typeof StatusAmazonBedrockPolicyGenerationsApi)[keyof typeof StatusAmazonBedrockPolicyGenerationsApi]
  | (string & {});

export const statusAmazonBedrockPolicyGenerationsApiSchema: EnumSchema<StatusAmazonBedrockPolicyGenerationsApi> =
  s.enumOf<StatusAmazonBedrockPolicyGenerationsApi>(StatusAmazonBedrockPolicyGenerationsApi);
