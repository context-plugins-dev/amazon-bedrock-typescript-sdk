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
import { insightSchema, type Insight } from "./insight.js";
import { ruleSchema, type Rule } from "./rule.js";

export type OnlineEvaluationConfigsCreateRequest = {
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If you don't specify this field, a value is randomly generated for you. If this token
   * matches a previous request, the service ignores the request, but doesn't return an error. For
   * more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /** The name of the online evaluation configuration. Must be unique within your account. */
  onlineEvaluationConfigName: string;
  /**
   * The description of the online evaluation configuration that explains its monitoring purpose and
   * scope.
   */
  description?: string;
  rule: Rule;
  /** Exactly one member is set. */
  dataSourceConfig: BedrockAgentcoreControlDataSourceConfig;
  /**
   * The list of evaluators to apply during online evaluation. Can include both built-in evaluators
   * and custom evaluators created with CreateEvaluator.
   */
  evaluators?: EvaluatorReference[];
  /** The list of insight types to run against agent sessions. */
  insights?: Insight[];
  clusteringConfig?: ClusteringConfig;
  outputConfig?: BedrockAgentcoreControlOutputConfig;
  /**
   * The Amazon Resource Name (ARN) of the IAM role that grants permissions to read from CloudWatch
   * logs, write evaluation results, and invoke Amazon Bedrock models for evaluation. If the
   * configuration references evaluators encrypted with a customer managed KMS key, this role must
   * also have kms:Decrypt permission on the KMS key. The service validates this permission at
   * configuration creation time. For more information, see Encryption at rest for AgentCore
   * Evaluations.
   */
  evaluationExecutionRoleArn: string;
  /**
   * Whether to enable the online evaluation configuration immediately upon creation. If true,
   * evaluation begins automatically.
   */
  enableOnCreate: boolean;
  /**
   * A map of tag keys and values to assign to an AgentCore Online Evaluation Config. Tags enable
   * you to categorize your resources in different ways, for example, by purpose, owner, or
   * environment.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const onlineEvaluationConfigsCreateRequestSchema: Schema<OnlineEvaluationConfigsCreateRequest> =
  s.object<OnlineEvaluationConfigsCreateRequest>(
    {
      clientToken: s.optional(s.string()),
      onlineEvaluationConfigName: s.string(),
      description: s.optional(s.string()),
      rule: ruleSchema,
      dataSourceConfig: bedrockAgentcoreControlDataSourceConfigSchema,
      evaluators: s.optional(s.array(s.lazy(() => evaluatorReferenceSchema))),
      insights: s.optional(s.array(s.lazy(() => insightSchema))),
      clusteringConfig: s.optional(s.lazy(() => clusteringConfigSchema)),
      outputConfig: s.optional(s.lazy(() => bedrockAgentcoreControlOutputConfigSchema)),
      evaluationExecutionRoleArn: s.string(),
      enableOnCreate: s.boolean(),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
