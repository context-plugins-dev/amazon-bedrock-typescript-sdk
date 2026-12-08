import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { evaluationJobResultsSchema, type EvaluationJobResults } from "./evaluation-job-results.js";
import { evaluatorSchema, type Evaluator } from "./evaluator.js";
import { insightSchema, type Insight } from "./insight.js";
import {
  statusAmazonBedrockEvaluationsApiSchema,
  type StatusAmazonBedrockEvaluationsApi,
} from "./status-amazon-bedrock-evaluations-api.js";

export type BatchEvaluationSummary = {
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
  /** The description of the batch evaluation. */
  description?: string;
  /** The list of evaluators applied during the batch evaluation. */
  evaluators?: Evaluator[];
  /** The list of insight analyses applied during the batch evaluation. */
  insights?: Insight[];
  evaluationResults?: EvaluationJobResults;
  /** The error details if the batch evaluation encountered failures. */
  errorDetails?: string[];
  /** The ARN of the KMS key used to encrypt evaluation data. */
  kmsKeyArn?: string;
  /** The timestamp when the batch evaluation was last updated. */
  updatedAt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchEvaluationSummarySchema: Schema<BatchEvaluationSummary> = s.object<BatchEvaluationSummary>(
  {
    batchEvaluationId: s.string(),
    batchEvaluationArn: s.string(),
    batchEvaluationName: s.string(),
    status: statusAmazonBedrockEvaluationsApiSchema,
    createdAt: s.string(),
    description: s.optional(s.string()),
    evaluators: s.optional(s.array(s.lazy(() => evaluatorSchema))),
    insights: s.optional(s.array(s.lazy(() => insightSchema))),
    evaluationResults: s.optional(s.lazy(() => evaluationJobResultsSchema)),
    errorDetails: s.optional(s.array(s.string())),
    kmsKeyArn: s.optional(s.string()),
    updatedAt: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
