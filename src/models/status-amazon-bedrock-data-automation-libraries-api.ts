import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusAmazonBedrockDataAutomationLibrariesApi = {
  Active: "ACTIVE",
  Deleting: "DELETING",
} as const;
export type StatusAmazonBedrockDataAutomationLibrariesApi =
  | (typeof StatusAmazonBedrockDataAutomationLibrariesApi)[keyof typeof StatusAmazonBedrockDataAutomationLibrariesApi]
  | (string & {});

export const statusAmazonBedrockDataAutomationLibrariesApiSchema: EnumSchema<StatusAmazonBedrockDataAutomationLibrariesApi> =
  s.enumOf<StatusAmazonBedrockDataAutomationLibrariesApi>(StatusAmazonBedrockDataAutomationLibrariesApi);
