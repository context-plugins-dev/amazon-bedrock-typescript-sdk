import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { evaluatorConfigSchema, type EvaluatorConfig } from "./evaluator-config.js";
import {
  evaluatorTypeGetEvaluatorResponseSchema,
  type EvaluatorTypeGetEvaluatorResponse,
} from "./evaluator-type-get-evaluator-response.js";
import { levelSchema, type Level } from "./level.js";
import { providerSchema, type Provider } from "./provider.js";
import {
  statusAmazonBedrockEvaluatorsApiSchema,
  type StatusAmazonBedrockEvaluatorsApi,
} from "./status-amazon-bedrock-evaluators-api.js";

export type GetEvaluatorResponse = {
  /** The Amazon Resource Name (ARN) of the evaluator. */
  evaluatorArn: string;
  /** The unique identifier of the evaluator. */
  evaluatorId: string;
  /** The name of the evaluator. */
  evaluatorName: string;
  /** The description of the evaluator. */
  description?: string;
  /** Exactly one member is set. */
  evaluatorConfig: EvaluatorConfig;
  /**
   * The kind of evaluator resource. Valid values: Builtin – An Amazon Web Services-managed global
   * evaluator. ThirdParty – An Amazon Web Services-managed global evaluator from a third-party
   * provider. Custom – A customer-created evaluator. CustomCode – A customer-created code-based
   * evaluator. CustomDerived – A customer-created evaluator derived from an existing base
   * evaluator.
   */
  evaluatorType?: EvaluatorTypeGetEvaluatorResponse;
  /** The source of the evaluator's logic: Amazon Web Services, a third-party library, or you. */
  provider?: Provider;
  /**
   * The evaluation level (TOOL_CALL, TRACE, or SESSION) that determines the scope of evaluation.
   */
  level: Level;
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

export const getEvaluatorResponseSchema: Schema<GetEvaluatorResponse> = s.object<GetEvaluatorResponse>(
  {
    evaluatorArn: s.string(),
    evaluatorId: s.string(),
    evaluatorName: s.string(),
    description: s.optional(s.string()),
    evaluatorConfig: evaluatorConfigSchema,
    evaluatorType: s.optional(s.lazy(() => evaluatorTypeGetEvaluatorResponseSchema)),
    provider: s.optional(s.lazy(() => providerSchema)),
    level: levelSchema,
    status: statusAmazonBedrockEvaluatorsApiSchema,
    createdAt: s.string(),
    updatedAt: s.string(),
    lockedForModification: s.optional(s.boolean()),
    kmsKeyArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
