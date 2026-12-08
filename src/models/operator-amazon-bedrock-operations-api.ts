import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The relationship that the metadata key and value must have for a memory record to match. */
export const OperatorAmazonBedrockOperationsApi = {
  EqualsTo: "EQUALS_TO",
  Exists: "EXISTS",
  NotExists: "NOT_EXISTS",
  Before: "BEFORE",
  After: "AFTER",
  Contains: "CONTAINS",
  GreaterThan: "GREATER_THAN",
  GreaterThanOrEquals: "GREATER_THAN_OR_EQUALS",
  LessThan: "LESS_THAN",
  LessThanOrEquals: "LESS_THAN_OR_EQUALS",
} as const;
export type OperatorAmazonBedrockOperationsApi =
  | (typeof OperatorAmazonBedrockOperationsApi)[keyof typeof OperatorAmazonBedrockOperationsApi]
  | (string & {});

export const operatorAmazonBedrockOperationsApiSchema: EnumSchema<OperatorAmazonBedrockOperationsApi> =
  s.enumOf<OperatorAmazonBedrockOperationsApi>(OperatorAmazonBedrockOperationsApi);
