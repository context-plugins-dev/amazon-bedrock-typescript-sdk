import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The invocation's status. */
export const StatusAmazonBedrockAsyncInvokeApi = {
  InProgress: "InProgress",
  Completed: "Completed",
  Failed: "Failed",
} as const;
export type StatusAmazonBedrockAsyncInvokeApi =
  | (typeof StatusAmazonBedrockAsyncInvokeApi)[keyof typeof StatusAmazonBedrockAsyncInvokeApi]
  | (string & {});

export const statusAmazonBedrockAsyncInvokeApiSchema: EnumSchema<StatusAmazonBedrockAsyncInvokeApi> =
  s.enumOf<StatusAmazonBedrockAsyncInvokeApi>(StatusAmazonBedrockAsyncInvokeApi);
