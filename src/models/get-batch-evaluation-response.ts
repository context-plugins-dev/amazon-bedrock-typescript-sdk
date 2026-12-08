import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentcoreOutputConfigSchema,
  type BedrockAgentcoreOutputConfig,
} from "./bedrock-agentcore-output-config.js";
import { dataSourceConfigSchema, type DataSourceConfig } from "./data-source-config.js";
import { evaluationJobResultsSchema, type EvaluationJobResults } from "./evaluation-job-results.js";
import { evaluatorSchema, type Evaluator } from "./evaluator.js";
import {
  executionSummaryClusteringResultContentSchema,
  type ExecutionSummaryClusteringResultContent,
} from "./execution-summary-clustering-result-content.js";
import {
  failureAnalysisResultContentSchema,
  type FailureAnalysisResultContent,
} from "./failure-analysis-result-content.js";
import { insightResultSchema, type InsightResult } from "./insight-result.js";
import { insightSchema, type Insight } from "./insight.js";
import {
  statusAmazonBedrockEvaluationsApiSchema,
  type StatusAmazonBedrockEvaluationsApi,
} from "./status-amazon-bedrock-evaluations-api.js";
import {
  userIntentClusteringResultContentSchema,
  type UserIntentClusteringResultContent,
} from "./user-intent-clustering-result-content.js";

export type GetBatchEvaluationResponse = {
  /** The unique identifier of the batch evaluation. */
  batchEvaluationId: string;
  /** The Amazon Resource Name (ARN) of the batch evaluation. */
  batchEvaluationArn: string;
  /** The name of the batch evaluation. */
  batchEvaluationName: string;
  /** The current status of the batch evaluation. */
  status: StatusAmazonBedrockEvaluationsApi;
  /** The timestamp when the batch evaluation was created. */
  createdAt: string;
  /** The list of evaluators applied during the batch evaluation. */
  evaluators?: Evaluator[];
  /** The list of insight analyses applied during the batch evaluation. */
  insights?: Insight[];
  /** Exactly one member is set. */
  dataSourceConfig?: DataSourceConfig;
  /** Exactly one member is set. */
  outputConfig?: BedrockAgentcoreOutputConfig;
  evaluationResults?: EvaluationJobResults;
  /**
   * The insights generated when the batch evaluation includes the Builtin.FailureAnalysis
   * evaluator. Each insight groups related failures found across the evaluated sessions. An empty
   * list means that no failures were found. If the analysis fails, this field is omitted and
   * errorDetails describes the error.
   */
  insightResults?: InsightResult[];
  failureAnalysisResult?: FailureAnalysisResultContent;
  userIntentResult?: UserIntentClusteringResultContent;
  executionSummaryResult?: ExecutionSummaryClusteringResultContent;
  /** The error details if the batch evaluation encountered failures. */
  errorDetails?: string[];
  /** The description of the batch evaluation. */
  description?: string;
  /** The timestamp when the batch evaluation was last updated. */
  updatedAt?: string;
  /** The ARN of the KMS key used to encrypt evaluation data. */
  kmsKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBatchEvaluationResponseSchema: Schema<GetBatchEvaluationResponse> =
  s.object<GetBatchEvaluationResponse>(
    {
      batchEvaluationId: s.string(),
      batchEvaluationArn: s.string(),
      batchEvaluationName: s.string(),
      status: statusAmazonBedrockEvaluationsApiSchema,
      createdAt: s.string(),
      evaluators: s.optional(s.array(s.lazy(() => evaluatorSchema))),
      insights: s.optional(s.array(s.lazy(() => insightSchema))),
      dataSourceConfig: s.optional(s.lazy(() => dataSourceConfigSchema)),
      outputConfig: s.optional(s.lazy(() => bedrockAgentcoreOutputConfigSchema)),
      evaluationResults: s.optional(s.lazy(() => evaluationJobResultsSchema)),
      insightResults: s.optional(s.array(s.lazy(() => insightResultSchema))),
      failureAnalysisResult: s.optional(s.lazy(() => failureAnalysisResultContentSchema)),
      userIntentResult: s.optional(s.lazy(() => userIntentClusteringResultContentSchema)),
      executionSummaryResult: s.optional(s.lazy(() => executionSummaryClusteringResultContentSchema)),
      errorDetails: s.optional(s.array(s.string())),
      description: s.optional(s.string()),
      updatedAt: s.optional(s.string()),
      kmsKeyArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
