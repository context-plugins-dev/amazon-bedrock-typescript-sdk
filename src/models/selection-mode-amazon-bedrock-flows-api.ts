import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The mode for selecting metadata fields for reranking. */
export const SelectionModeAmazonBedrockFlowsApi = {
  Selective: "SELECTIVE",
  All: "ALL",
} as const;
export type SelectionModeAmazonBedrockFlowsApi =
  | (typeof SelectionModeAmazonBedrockFlowsApi)[keyof typeof SelectionModeAmazonBedrockFlowsApi]
  | (string & {});

export const selectionModeAmazonBedrockFlowsApiSchema: EnumSchema<SelectionModeAmazonBedrockFlowsApi> =
  s.enumOf<SelectionModeAmazonBedrockFlowsApi>(SelectionModeAmazonBedrockFlowsApi);
