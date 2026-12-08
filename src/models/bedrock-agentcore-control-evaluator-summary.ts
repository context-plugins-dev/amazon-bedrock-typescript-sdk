import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { evaluatorTypeSchema, type EvaluatorType } from "./evaluator-type.js";
import { levelSchema, type Level } from "./level.js";
import { providerSchema, type Provider } from "./provider.js";
import {
  statusAmazonBedrockEvaluatorsApiSchema,
  type StatusAmazonBedrockEvaluatorsApi,
} from "./status-amazon-bedrock-evaluators-api.js";

export type BedrockAgentcoreControlEvaluatorSummary = {
  /** The Amazon Resource Name (ARN) of the evaluator. */
  evaluatorArn: string;
  /** The unique identifier of the evaluator. */
  evaluatorId: string;
  /** The name of the evaluator. */
  evaluatorName: string;
  /** The description of the evaluator. */
  description?: string;
  /**
   * The type of evaluator, indicating whether it is a built-in evaluator provided by the service or
   * a custom evaluator created by the user.
   */
  evaluatorType: EvaluatorType;
  /** The source of the evaluator's logic: Amazon Web Services, a third-party library, or you. */
  provider?: Provider;
  /**
   * The evaluation level (TOOL_CALL, TRACE, or SESSION) that determines the scope of evaluation.
   */
  level?: Level;
  /** The current status of the evaluator. */
  status: StatusAmazonBedrockEvaluatorsApi;
  /** The timestamp when the evaluator was created. */
  createdAt: string;
  /** The timestamp when the evaluator was last updated. */
  updatedAt: string;
  /**
   * Whether the evaluator is locked for modification due to being referenced by active online
   * evaluation configurations.
   */
  lockedForModification?: boolean;
  /**
   * The Amazon Resource Name (ARN) of the customer managed KMS key used to encrypt the evaluator's
   * sensitive data. This field is only present for evaluators encrypted with a customer managed
   * key.
   */
  kmsKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentcoreControlEvaluatorSummarySchema: Schema<BedrockAgentcoreControlEvaluatorSummary> =
  s.object<BedrockAgentcoreControlEvaluatorSummary>(
    {
      evaluatorArn: s.string(),
      evaluatorId: s.string(),
      evaluatorName: s.string(),
      description: s.optional(s.string()),
      evaluatorType: evaluatorTypeSchema,
      provider: s.optional(s.lazy(() => providerSchema)),
      level: s.optional(s.lazy(() => levelSchema)),
      status: statusAmazonBedrockEvaluatorsApiSchema,
      createdAt: s.string(),
      updatedAt: s.string(),
      lockedForModification: s.optional(s.boolean()),
      kmsKeyArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
