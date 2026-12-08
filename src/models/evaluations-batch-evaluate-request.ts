import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentcoreOutputConfigSchema,
  type BedrockAgentcoreOutputConfig,
} from "./bedrock-agentcore-output-config.js";
import { dataSourceConfigSchema, type DataSourceConfig } from "./data-source-config.js";
import { evaluationMetadataSchema, type EvaluationMetadata } from "./evaluation-metadata.js";
import { evaluatorSchema, type Evaluator } from "./evaluator.js";
import { insightSchema, type Insight } from "./insight.js";

export type EvaluationsBatchEvaluateRequest = {
  /** The name of the batch evaluation. Must be unique within your account. */
  batchEvaluationName: string;
  /**
   * The list of evaluators to apply during the batch evaluation. Can include both built-in
   * evaluators and custom evaluators. Maximum of 10 evaluators.
   */
  evaluators?: Evaluator[];
  /**
   * The list of insight analyses to run against sessions during the batch evaluation. Maximum of 10
   * insights.
   */
  insights?: Insight[];
  /** Exactly one member is set. */
  dataSourceConfig: DataSourceConfig;
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If this token matches a previous request, the service ignores the request, but does not
   * return an error.
   */
  clientToken?: string;
  /** Exactly one member is set. */
  evaluationMetadata?: EvaluationMetadata;
  /** A map of tag keys and values to associate with the batch evaluation. */
  tags?: Record<string, string>;
  /**
   * The ARN of the KMS key used to encrypt evaluation data. If provided, customer data is encrypted
   * at rest with the specified key.
   */
  kmsKeyArn?: string;
  /** The description of the batch evaluation. */
  description?: string;
  /** Exactly one member is set. */
  outputConfig?: BedrockAgentcoreOutputConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationsBatchEvaluateRequestSchema: Schema<EvaluationsBatchEvaluateRequest> =
  s.object<EvaluationsBatchEvaluateRequest>(
    {
      batchEvaluationName: s.string(),
      evaluators: s.optional(s.array(s.lazy(() => evaluatorSchema))),
      insights: s.optional(s.array(s.lazy(() => insightSchema))),
      dataSourceConfig: dataSourceConfigSchema,
      clientToken: s.optional(s.string()),
      evaluationMetadata: s.optional(s.lazy(() => evaluationMetadataSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
      kmsKeyArn: s.optional(s.string()),
      description: s.optional(s.string()),
      outputConfig: s.optional(s.lazy(() => bedrockAgentcoreOutputConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
