import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusEqualsAmazonBedrockModelCustomizationApi = {
  Creating: "Creating",
  Active: "Active",
  Failed: "Failed",
} as const;
export type StatusEqualsAmazonBedrockModelCustomizationApi =
  | (typeof StatusEqualsAmazonBedrockModelCustomizationApi)[keyof typeof StatusEqualsAmazonBedrockModelCustomizationApi]
  | (string & {});

export const statusEqualsAmazonBedrockModelCustomizationApiSchema: EnumSchema<StatusEqualsAmazonBedrockModelCustomizationApi> =
  s.enumOf<StatusEqualsAmazonBedrockModelCustomizationApi>(StatusEqualsAmazonBedrockModelCustomizationApi);
