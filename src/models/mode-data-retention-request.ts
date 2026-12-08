import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The data retention mode to set for the account. */
export const ModeDataRetentionRequest = {
  Default: "default",
  None: "none",
  AwsReview: "aws_review",
  ProviderDataShare: "provider_data_share",
  Inherit: "inherit",
} as const;
export type ModeDataRetentionRequest =
  | (typeof ModeDataRetentionRequest)[keyof typeof ModeDataRetentionRequest]
  | (string & {});

export const modeDataRetentionRequestSchema: EnumSchema<ModeDataRetentionRequest> =
  s.enumOf<ModeDataRetentionRequest>(ModeDataRetentionRequest);
