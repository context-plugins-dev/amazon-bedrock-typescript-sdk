import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentcoreControlDataSourceConfigSchema,
  type BedrockAgentcoreControlDataSourceConfig,
} from "./bedrock-agentcore-control-data-source-config.js";
import {
  bedrockAgentcoreControlOutputConfigSchema,
  type BedrockAgentcoreControlOutputConfig,
} from "./bedrock-agentcore-control-output-config.js";
import { clusteringConfigSchema, type ClusteringConfig } from "./clustering-config.js";
import { evaluatorReferenceSchema, type EvaluatorReference } from "./evaluator-reference.js";
import {
  executionStatusAmazonBedrockOnlineEvaluationConfigsApiSchema,
  type ExecutionStatusAmazonBedrockOnlineEvaluationConfigsApi,
} from "./execution-status-amazon-bedrock-online-evaluation-configs-api.js";
import { insightSchema, type Insight } from "./insight.js";
import { ruleSchema, type Rule } from "./rule.js";
import {
  statusAmazonBedrockOnlineEvaluationConfigsApiSchema,
  type StatusAmazonBedrockOnlineEvaluationConfigsApi,
} from "./status-amazon-bedrock-online-evaluation-configs-api.js";

export type GetOnlineEvaluationConfigResponse = {
  /** The Amazon Resource Name (ARN) of the online evaluation configuration. */
  onlineEvaluationConfigArn: string;
  /** The unique identifier of the online evaluation configuration. */
  onlineEvaluationConfigId: string;
  /** The name of the online evaluation configuration. */
  onlineEvaluationConfigName: string;
  /** The description of the online evaluation configuration. */
  description?: string;
  rule: Rule;
  /** Exactly one member is set. */
  dataSourceConfig: BedrockAgentcoreControlDataSourceConfig;
  /** The list of evaluators applied during online evaluation. */
  evaluators?: EvaluatorReference[];
  /** The list of insight types configured for this evaluation. */
  insights?: Insight[];
  clusteringConfig?: ClusteringConfig;
  outputConfig?: BedrockAgentcoreControlOutputConfig;
  /** The Amazon Resource Name (ARN) of the IAM role used for evaluation execution. */
  evaluationExecutionRoleArn?: string;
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getOnlineEvaluationConfigResponseSchema: Schema<GetOnlineEvaluationConfigResponse> =
  s.object<GetOnlineEvaluationConfigResponse>(
    {
      onlineEvaluationConfigArn: s.string(),
      onlineEvaluationConfigId: s.string(),
      onlineEvaluationConfigName: s.string(),
      description: s.optional(s.string()),
      rule: ruleSchema,
      dataSourceConfig: bedrockAgentcoreControlDataSourceConfigSchema,
      evaluators: s.optional(s.array(s.lazy(() => evaluatorReferenceSchema))),
      insights: s.optional(s.array(s.lazy(() => insightSchema))),
      clusteringConfig: s.optional(s.lazy(() => clusteringConfigSchema)),
      outputConfig: s.optional(s.lazy(() => bedrockAgentcoreControlOutputConfigSchema)),
      evaluationExecutionRoleArn: s.optional(s.string()),
      status: statusAmazonBedrockOnlineEvaluationConfigsApiSchema,
      executionStatus: executionStatusAmazonBedrockOnlineEvaluationConfigsApiSchema,
      createdAt: s.string(),
      updatedAt: s.string(),
      failureReason: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
