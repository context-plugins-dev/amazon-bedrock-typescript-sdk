import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The comparison operator to use for filtering. */
export const OperatorAmazonBedrockOnlineEvaluationConfigsApi = {
  Equals: "Equals",
  NotEquals: "NotEquals",
  GreaterThan: "GreaterThan",
  LessThan: "LessThan",
  GreaterThanOrEqual: "GreaterThanOrEqual",
  LessThanOrEqual: "LessThanOrEqual",
  Contains: "Contains",
  NotContains: "NotContains",
} as const;
export type OperatorAmazonBedrockOnlineEvaluationConfigsApi =
  | (typeof OperatorAmazonBedrockOnlineEvaluationConfigsApi)[keyof typeof OperatorAmazonBedrockOnlineEvaluationConfigsApi]
  | (string & {});

export const operatorAmazonBedrockOnlineEvaluationConfigsApiSchema: EnumSchema<OperatorAmazonBedrockOnlineEvaluationConfigsApi> =
  s.enumOf<OperatorAmazonBedrockOnlineEvaluationConfigsApi>(OperatorAmazonBedrockOnlineEvaluationConfigsApi);
