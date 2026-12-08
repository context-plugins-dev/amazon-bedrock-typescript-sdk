import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { evaluatorConfigSchema, type EvaluatorConfig } from "./evaluator-config.js";
import { levelEvaluatorsRequestSchema, type LevelEvaluatorsRequest } from "./level-evaluators-request.js";

export type EvaluatorsRequest = {
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If you don't specify this field, a value is randomly generated for you. If this token
   * matches a previous request, the service ignores the request, but doesn't return an error. For
   * more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /** The updated description of the evaluator. */
  description?: string;
  /** Exactly one member is set. */
  evaluatorConfig?: EvaluatorConfig;
  /**
   * The updated evaluation level (TOOL_CALL, TRACE, or SESSION) that determines the scope of
   * evaluation.
   */
  level?: LevelEvaluatorsRequest;
  /**
   * The Amazon Resource Name (ARN) of a customer managed KMS key to use for encrypting sensitive
   * evaluator data. Specify a new key ARN to rotate the encryption key, or specify a key ARN to add
   * encryption to an evaluator that was previously created without one. When you rotate to a new
   * key, the service decrypts the existing data with the old key and re-encrypts it with the new
   * key. Only symmetric encryption KMS keys are supported. For more information, see Encryption at
   * rest for AgentCore Evaluations.
   */
  kmsKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluatorsRequestSchema: Schema<EvaluatorsRequest> = s.object<EvaluatorsRequest>(
  {
    clientToken: s.optional(s.string()),
    description: s.optional(s.string()),
    evaluatorConfig: s.optional(s.lazy(() => evaluatorConfigSchema)),
    level: s.optional(s.lazy(() => levelEvaluatorsRequestSchema)),
    kmsKeyArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
