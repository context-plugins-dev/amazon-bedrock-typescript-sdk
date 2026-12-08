import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the inference profile. ACTIVE means that the inference profile is ready to be used.
 */
export const StatusAmazonBedrockInferenceProfilesApi = {
  Active: "ACTIVE",
} as const;
export type StatusAmazonBedrockInferenceProfilesApi =
  | (typeof StatusAmazonBedrockInferenceProfilesApi)[keyof typeof StatusAmazonBedrockInferenceProfilesApi]
  | (string & {});

export const statusAmazonBedrockInferenceProfilesApiSchema: EnumSchema<StatusAmazonBedrockInferenceProfilesApi> =
  s.enumOf<StatusAmazonBedrockInferenceProfilesApi>(StatusAmazonBedrockInferenceProfilesApi);
