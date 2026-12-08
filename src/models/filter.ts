import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentcoreControlFilterValueSchema,
  type BedrockAgentcoreControlFilterValue,
} from "./bedrock-agentcore-control-filter-value.js";
import {
  operatorAmazonBedrockOnlineEvaluationConfigsApiSchema,
  type OperatorAmazonBedrockOnlineEvaluationConfigsApi,
} from "./operator-amazon-bedrock-online-evaluation-configs-api.js";

export type Filter = {
  /** The key or field name to filter on within the agent trace data. */
  key: string;
  /** The comparison operator to use for filtering. */
  operator: OperatorAmazonBedrockOnlineEvaluationConfigsApi;
  /** Exactly one member is set. */
  value: BedrockAgentcoreControlFilterValue;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterSchema: Schema<Filter> = s.object<Filter>(
  {
    key: s.string(),
    operator: operatorAmazonBedrockOnlineEvaluationConfigsApiSchema,
    value: bedrockAgentcoreControlFilterValueSchema,
  },
  { additionalProperties: s.json() },
);
