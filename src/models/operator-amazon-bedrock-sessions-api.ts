import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Operator applied to the event metadata filter expression. */
export const OperatorAmazonBedrockSessionsApi = {
  EqualsTo: "EQUALS_TO",
  Exists: "EXISTS",
  NotExists: "NOT_EXISTS",
} as const;
export type OperatorAmazonBedrockSessionsApi =
  | (typeof OperatorAmazonBedrockSessionsApi)[keyof typeof OperatorAmazonBedrockSessionsApi]
  | (string & {});

export const operatorAmazonBedrockSessionsApiSchema: EnumSchema<OperatorAmazonBedrockSessionsApi> =
  s.enumOf<OperatorAmazonBedrockSessionsApi>(OperatorAmazonBedrockSessionsApi);
