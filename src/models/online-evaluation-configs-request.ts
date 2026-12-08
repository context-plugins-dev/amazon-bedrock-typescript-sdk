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
  executionStatusOnlineEvaluationConfigsRequestSchema,
  type ExecutionStatusOnlineEvaluationConfigsRequest,
} from "./execution-status-online-evaluation-configs-request.js";
import { insightSchema, type Insight } from "./insight.js";
import { ruleSchema, type Rule } from "./rule.js";

export type OnlineEvaluationConfigsRequest = {
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If you don't specify this field, a value is randomly generated for you. If this token
   * matches a previous request, the service ignores the request, but doesn't return an error. For
   * more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /** The updated description of the online evaluation configuration. */
  description?: string;
  rule?: Rule;
  /** Exactly one member is set. */
  dataSourceConfig?: BedrockAgentcoreControlDataSourceConfig;
  /** The updated list of evaluators to apply during online evaluation. */
  evaluators?: EvaluatorReference[];
  /** The updated list of insight types to run against agent sessions. */
  insights?: Insight[];
  clusteringConfig?: ClusteringConfig;
  outputConfig?: BedrockAgentcoreControlOutputConfig;
  /** The updated Amazon Resource Name (ARN) of the IAM role used for evaluation execution. */
  evaluationExecutionRoleArn?: string;
  /** The updated execution status to enable or disable the online evaluation. */
  executionStatus?: ExecutionStatusOnlineEvaluationConfigsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const onlineEvaluationConfigsRequestSchema: Schema<OnlineEvaluationConfigsRequest> =
  s.object<OnlineEvaluationConfigsRequest>(
    {
      clientToken: s.optional(s.string()),
      description: s.optional(s.string()),
      rule: s.optional(s.lazy(() => ruleSchema)),
      dataSourceConfig: s.optional(s.lazy(() => bedrockAgentcoreControlDataSourceConfigSchema)),
      evaluators: s.optional(s.array(s.lazy(() => evaluatorReferenceSchema))),
      insights: s.optional(s.array(s.lazy(() => insightSchema))),
      clusteringConfig: s.optional(s.lazy(() => clusteringConfigSchema)),
      outputConfig: s.optional(s.lazy(() => bedrockAgentcoreControlOutputConfigSchema)),
      evaluationExecutionRoleArn: s.optional(s.string()),
      executionStatus: s.optional(s.lazy(() => executionStatusOnlineEvaluationConfigsRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
