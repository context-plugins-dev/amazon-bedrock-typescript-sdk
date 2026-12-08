import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The match operator. StringEquals requires an exact match. StringLike supports wildcard patterns
 * using * and ?.
 */
export const OperatorAmazonBedrockRulesApi = {
  StringEquals: "StringEquals",
  StringLike: "StringLike",
} as const;
export type OperatorAmazonBedrockRulesApi =
  | (typeof OperatorAmazonBedrockRulesApi)[keyof typeof OperatorAmazonBedrockRulesApi]
  | (string & {});

export const operatorAmazonBedrockRulesApiSchema: EnumSchema<OperatorAmazonBedrockRulesApi> =
  s.enumOf<OperatorAmazonBedrockRulesApi>(OperatorAmazonBedrockRulesApi);
