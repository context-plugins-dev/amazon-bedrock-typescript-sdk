import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the custom model deployment. Possible values are CREATING, ACTIVE, and FAILED. */
export const StatusAmazonBedrockModelCustomizationApi = {
  Creating: "Creating",
  Active: "Active",
  Failed: "Failed",
} as const;
export type StatusAmazonBedrockModelCustomizationApi =
  | (typeof StatusAmazonBedrockModelCustomizationApi)[keyof typeof StatusAmazonBedrockModelCustomizationApi]
  | (string & {});

export const statusAmazonBedrockModelCustomizationApiSchema: EnumSchema<StatusAmazonBedrockModelCustomizationApi> =
  s.enumOf<StatusAmazonBedrockModelCustomizationApi>(StatusAmazonBedrockModelCustomizationApi);
