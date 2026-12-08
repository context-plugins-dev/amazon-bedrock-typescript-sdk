import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the memory record operation (e.g., SUCCEEDED, FAILED). */
export const StatusAmazonBedrockMemoryrecordsApi = {
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
} as const;
export type StatusAmazonBedrockMemoryrecordsApi =
  | (typeof StatusAmazonBedrockMemoryrecordsApi)[keyof typeof StatusAmazonBedrockMemoryrecordsApi]
  | (string & {});

export const statusAmazonBedrockMemoryrecordsApiSchema: EnumSchema<StatusAmazonBedrockMemoryrecordsApi> =
  s.enumOf<StatusAmazonBedrockMemoryrecordsApi>(StatusAmazonBedrockMemoryrecordsApi);
