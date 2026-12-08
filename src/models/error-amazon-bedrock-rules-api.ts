import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ErrorAmazonBedrockRulesApi = {
  ConnectionError: "CONNECTION_ERROR",
  FirstByteTimeout: "FIRST_BYTE_TIMEOUT",
  Unroutable: "UNROUTABLE",
} as const;
export type ErrorAmazonBedrockRulesApi =
  | (typeof ErrorAmazonBedrockRulesApi)[keyof typeof ErrorAmazonBedrockRulesApi]
  | (string & {});

export const errorAmazonBedrockRulesApiSchema: EnumSchema<ErrorAmazonBedrockRulesApi> =
  s.enumOf<ErrorAmazonBedrockRulesApi>(ErrorAmazonBedrockRulesApi);
