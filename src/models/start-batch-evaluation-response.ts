import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentcoreOutputConfigSchema,
  type BedrockAgentcoreOutputConfig,
} from "./bedrock-agentcore-output-config.js";
import { evaluatorSchema, type Evaluator } from "./evaluator.js";
import { insightSchema, type Insight } from "./insight.js";
import {
  statusStartBatchEvaluationResponseSchema,
  type StatusStartBatchEvaluationResponse,
} from "./status-start-batch-evaluation-response.js";

export type StartBatchEvaluationResponse = {
  /** The unique identifier of the created batch evaluation. */
  batchEvaluationId: string;
  /** The Amazon Resource Name (ARN) of the created batch evaluation. */
  batchEvaluationArn: string;
  /** The name of the batch evaluation. */
  batchEvaluationName: string;
  /** The list of evaluators applied during the batch evaluation. */
  evaluators?: Evaluator[];
  /** The list of insight analyses applied during the batch evaluation. */
  insights?: Insight[];
  /** The status of the batch evaluation. */
  status: StatusStartBatchEvaluationResponse;
  /** The timestamp when the batch evaluation was created. */
  createdAt: string;
  /** Exactly one member is set. */
  outputConfig?: BedrockAgentcoreOutputConfig;
  /** The tags associated with the batch evaluation. */
  tags?: Record<string, string>;
  /** The ARN of the KMS key used to encrypt evaluation data. */
  kmsKeyArn?: string;
  /** The description of the batch evaluation. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startBatchEvaluationResponseSchema: Schema<StartBatchEvaluationResponse> =
  s.object<StartBatchEvaluationResponse>(
    {
      batchEvaluationId: s.string(),
      batchEvaluationArn: s.string(),
      batchEvaluationName: s.string(),
      evaluators: s.optional(s.array(s.lazy(() => evaluatorSchema))),
      insights: s.optional(s.array(s.lazy(() => insightSchema))),
      status: statusStartBatchEvaluationResponseSchema,
      createdAt: s.string(),
      outputConfig: s.optional(s.lazy(() => bedrockAgentcoreOutputConfigSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
      kmsKeyArn: s.optional(s.string()),
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
