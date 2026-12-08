import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Always INACTIVE on this response. The content review has not run when this call returns, so the
 * resource is not yet usable.
 */
export const StatusAmazonBedrockRetrievalinstructionsApi = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type StatusAmazonBedrockRetrievalinstructionsApi =
  | (typeof StatusAmazonBedrockRetrievalinstructionsApi)[keyof typeof StatusAmazonBedrockRetrievalinstructionsApi]
  | (string & {});

export const statusAmazonBedrockRetrievalinstructionsApiSchema: EnumSchema<StatusAmazonBedrockRetrievalinstructionsApi> =
  s.enumOf<StatusAmazonBedrockRetrievalinstructionsApi>(StatusAmazonBedrockRetrievalinstructionsApi);
