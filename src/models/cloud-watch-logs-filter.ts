import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterValueSchema, type FilterValue } from "./filter-value.js";
import {
  operatorAmazonBedrockOnlineEvaluationConfigsApiSchema,
  type OperatorAmazonBedrockOnlineEvaluationConfigsApi,
} from "./operator-amazon-bedrock-online-evaluation-configs-api.js";

export type CloudWatchLogsFilter = {
  /** The key or field name to filter on within the agent trace data. */
  key: string;
  /** The comparison operator to use for filtering. */
  operator: OperatorAmazonBedrockOnlineEvaluationConfigsApi;
  /** Exactly one member is set. */
  value: FilterValue;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cloudWatchLogsFilterSchema: Schema<CloudWatchLogsFilter> = s.object<CloudWatchLogsFilter>(
  {
    key: s.string(),
    operator: operatorAmazonBedrockOnlineEvaluationConfigsApiSchema,
    value: filterValueSchema,
  },
  { additionalProperties: s.json() },
);
