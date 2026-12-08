import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { leftExpressionSchema, type LeftExpression } from "./left-expression.js";
import {
  operatorAmazonBedrockSessionsApiSchema,
  type OperatorAmazonBedrockSessionsApi,
} from "./operator-amazon-bedrock-sessions-api.js";
import { rightExpressionSchema, type RightExpression } from "./right-expression.js";

export type EventMetadataFilterExpression = {
  /** Exactly one member is set. */
  left: LeftExpression;
  /** Operator applied to the event metadata filter expression. */
  operator: OperatorAmazonBedrockSessionsApi;
  /** Exactly one member is set. */
  right?: RightExpression;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventMetadataFilterExpressionSchema: Schema<EventMetadataFilterExpression> =
  s.object<EventMetadataFilterExpression>(
    {
      left: leftExpressionSchema,
      operator: operatorAmazonBedrockSessionsApiSchema,
      right: s.optional(s.lazy(() => rightExpressionSchema)),
    },
    { additionalProperties: s.json() },
  );
