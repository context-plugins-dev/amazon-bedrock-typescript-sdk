import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the memory. */
export const StatusAmazonBedrockMemoriesApi = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Failed: "FAILED",
  Deleting: "DELETING",
  Updating: "UPDATING",
} as const;
export type StatusAmazonBedrockMemoriesApi =
  | (typeof StatusAmazonBedrockMemoriesApi)[keyof typeof StatusAmazonBedrockMemoriesApi]
  | (string & {});

export const statusAmazonBedrockMemoriesApiSchema: EnumSchema<StatusAmazonBedrockMemoriesApi> =
  s.enumOf<StatusAmazonBedrockMemoriesApi>(StatusAmazonBedrockMemoriesApi);
