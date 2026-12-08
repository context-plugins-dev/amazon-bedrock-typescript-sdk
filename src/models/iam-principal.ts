import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  operatorAmazonBedrockRulesApiSchema,
  type OperatorAmazonBedrockRulesApi,
} from "./operator-amazon-bedrock-rules-api.js";

export type IamPrincipal = {
  /**
   * The Amazon Resource Name (ARN) of the IAM principal. Supports user, role, and assumed-role
   * ARNs. Wildcards can be used with the StringLike operator.
   */
  arn: string;
  /**
   * The match operator. StringEquals requires an exact match. StringLike supports wildcard patterns
   * using * and ?.
   */
  operator?: OperatorAmazonBedrockRulesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const iamPrincipalSchema: Schema<IamPrincipal> = s.object<IamPrincipal>(
  {
    arn: s.string(),
    operator: s.optional(s.lazy(() => operatorAmazonBedrockRulesApiSchema)),
  },
  { additionalProperties: s.json() },
);
