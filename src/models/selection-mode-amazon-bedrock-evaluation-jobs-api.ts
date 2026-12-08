import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The mode for selecting which metadata fields to include in the reranking process. Valid values
 * are ALL (use all available metadata fields) or SELECTIVE (use only specified fields).
 */
export const SelectionModeAmazonBedrockEvaluationJobsApi = {
  Selective: "SELECTIVE",
  All: "ALL",
} as const;
export type SelectionModeAmazonBedrockEvaluationJobsApi =
  | (typeof SelectionModeAmazonBedrockEvaluationJobsApi)[keyof typeof SelectionModeAmazonBedrockEvaluationJobsApi]
  | (string & {});

export const selectionModeAmazonBedrockEvaluationJobsApiSchema: EnumSchema<SelectionModeAmazonBedrockEvaluationJobsApi> =
  s.enumOf<SelectionModeAmazonBedrockEvaluationJobsApi>(SelectionModeAmazonBedrockEvaluationJobsApi);
