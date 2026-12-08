import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clusteringConfigSchema, type ClusteringConfig } from "./clustering-config.js";
import {
  executionStatusAmazonBedrockOnlineEvaluationConfigsApiSchema,
  type ExecutionStatusAmazonBedrockOnlineEvaluationConfigsApi,
} from "./execution-status-amazon-bedrock-online-evaluation-configs-api.js";
import { insightSchema, type Insight } from "./insight.js";
import {
  statusAmazonBedrockOnlineEvaluationConfigsApiSchema,
  type StatusAmazonBedrockOnlineEvaluationConfigsApi,
} from "./status-amazon-bedrock-online-evaluation-configs-api.js";

export type OnlineEvaluationConfigSummary = {
  /** The Amazon Resource Name (ARN) of the online evaluation configuration. */
  onlineEvaluationConfigArn: string;
  /** The unique identifier of the online evaluation configuration. */
  onlineEvaluationConfigId: string;
  /** The name of the online evaluation configuration. */
  onlineEvaluationConfigName: string;
  /** The description of the online evaluation configuration. */
  description?: string;
  /** The status of the online evaluation configuration. */
  status: StatusAmazonBedrockOnlineEvaluationConfigsApi;
  /** The execution status indicating whether the online evaluation is currently running. */
  executionStatus: ExecutionStatusAmazonBedrockOnlineEvaluationConfigsApi;
  /** The timestamp when the online evaluation configuration was created. */
  createdAt: string;
  /** The timestamp when the online evaluation configuration was last updated. */
  updatedAt: string;
  /** The reason for failure if the online evaluation configuration execution failed. */
  failureReason?: string;
  /** The list of insight types configured for this evaluation. */
  insights?: Insight[];
  clusteringConfig?: ClusteringConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const onlineEvaluationConfigSummarySchema: Schema<OnlineEvaluationConfigSummary> =
  s.object<OnlineEvaluationConfigSummary>(
    {
      onlineEvaluationConfigArn: s.string(),
      onlineEvaluationConfigId: s.string(),
      onlineEvaluationConfigName: s.string(),
      description: s.optional(s.string()),
      status: statusAmazonBedrockOnlineEvaluationConfigsApiSchema,
      executionStatus: executionStatusAmazonBedrockOnlineEvaluationConfigsApiSchema,
      createdAt: s.string(),
      updatedAt: s.string(),
      failureReason: s.optional(s.string()),
      insights: s.optional(s.array(s.lazy(() => insightSchema))),
      clusteringConfig: s.optional(s.lazy(() => clusteringConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
