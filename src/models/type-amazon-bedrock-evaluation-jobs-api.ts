import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The data type of the metadata attribute. The type determines how the attribute can be used in
 * filter expressions and reranking.
 */
export const TypeAmazonBedrockEvaluationJobsApi = {
  String: "STRING",
  Number: "NUMBER",
  Boolean: "BOOLEAN",
  StringList: "STRING_LIST",
} as const;
export type TypeAmazonBedrockEvaluationJobsApi =
  | (typeof TypeAmazonBedrockEvaluationJobsApi)[keyof typeof TypeAmazonBedrockEvaluationJobsApi]
  | (string & {});

export const typeAmazonBedrockEvaluationJobsApiSchema: EnumSchema<TypeAmazonBedrockEvaluationJobsApi> =
  s.enumOf<TypeAmazonBedrockEvaluationJobsApi>(TypeAmazonBedrockEvaluationJobsApi);
