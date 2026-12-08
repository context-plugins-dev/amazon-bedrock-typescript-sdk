import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The data retention mode set for the account. */
export const ModePutAccountDataRetentionResponse = {
  Default: "default",
  None: "none",
  AwsReview: "aws_review",
  ProviderDataShare: "provider_data_share",
  Inherit: "inherit",
} as const;
export type ModePutAccountDataRetentionResponse =
  | (typeof ModePutAccountDataRetentionResponse)[keyof typeof ModePutAccountDataRetentionResponse]
  | (string & {});

export const modePutAccountDataRetentionResponseSchema: EnumSchema<ModePutAccountDataRetentionResponse> =
  s.enumOf<ModePutAccountDataRetentionResponse>(ModePutAccountDataRetentionResponse);
