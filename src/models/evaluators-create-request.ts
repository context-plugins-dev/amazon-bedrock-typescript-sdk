import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { evaluatorConfigSchema, type EvaluatorConfig } from "./evaluator-config.js";
import {
  levelEvaluatorsCreateRequestSchema,
  type LevelEvaluatorsCreateRequest,
} from "./level-evaluators-create-request.js";

export type EvaluatorsCreateRequest = {
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If you don't specify this field, a value is randomly generated for you. If this token
   * matches a previous request, the service ignores the request, but doesn't return an error. For
   * more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /** The name of the evaluator. Must be unique within your account. */
  evaluatorName: string;
  /** The description of the evaluator that explains its purpose and evaluation criteria. */
  description?: string;
  /** Exactly one member is set. */
  evaluatorConfig: EvaluatorConfig;
  /**
   * The evaluation level that determines the scope of evaluation. Valid values are TOOL_CALL for
   * individual tool invocations, TRACE for single request-response interactions, or SESSION for
   * entire conversation sessions.
   */
  level: LevelEvaluatorsCreateRequest;
  /**
   * The Amazon Resource Name (ARN) of a customer managed KMS key to use for encrypting sensitive
   * evaluator data, including instructions and rating scale. If you don't specify a KMS key, the
   * evaluator data is encrypted with an Amazon Web Services owned key. Only symmetric encryption
   * KMS keys are supported. For more information, see Encryption at rest for AgentCore Evaluations.
   */
  kmsKeyArn?: string;
  /**
   * A map of tag keys and values to assign to an AgentCore Evaluator. Tags enable you to categorize
   * your resources in different ways, for example, by purpose, owner, or environment.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluatorsCreateRequestSchema: Schema<EvaluatorsCreateRequest> =
  s.object<EvaluatorsCreateRequest>(
    {
      clientToken: s.optional(s.string()),
      evaluatorName: s.string(),
      description: s.optional(s.string()),
      evaluatorConfig: evaluatorConfigSchema,
      level: levelEvaluatorsCreateRequestSchema,
      kmsKeyArn: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
