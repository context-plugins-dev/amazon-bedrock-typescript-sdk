import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The data retention mode configured for the account. */
export const ModeAmazonBedrockOperationsApi = {
  Default: "default",
  None: "none",
  AwsReview: "aws_review",
  ProviderDataShare: "provider_data_share",
  Inherit: "inherit",
} as const;
export type ModeAmazonBedrockOperationsApi =
  | (typeof ModeAmazonBedrockOperationsApi)[keyof typeof ModeAmazonBedrockOperationsApi]
  | (string & {});

export const modeAmazonBedrockOperationsApiSchema: EnumSchema<ModeAmazonBedrockOperationsApi> =
  s.enumOf<ModeAmazonBedrockOperationsApi>(ModeAmazonBedrockOperationsApi);
