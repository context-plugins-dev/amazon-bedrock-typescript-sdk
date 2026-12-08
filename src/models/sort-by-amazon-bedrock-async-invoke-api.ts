import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SortByAmazonBedrockAsyncInvokeApi = {
  SubmissionTime: "SubmissionTime",
} as const;
export type SortByAmazonBedrockAsyncInvokeApi =
  | (typeof SortByAmazonBedrockAsyncInvokeApi)[keyof typeof SortByAmazonBedrockAsyncInvokeApi]
  | (string & {});

export const sortByAmazonBedrockAsyncInvokeApiSchema: EnumSchema<SortByAmazonBedrockAsyncInvokeApi> =
  s.enumOf<SortByAmazonBedrockAsyncInvokeApi>(SortByAmazonBedrockAsyncInvokeApi);
