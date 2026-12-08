import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentcoreTokenUsageSchema,
  type BedrockAgentcoreTokenUsage,
} from "./bedrock-agentcore-token-usage.js";
import { contextSchema, type Context } from "./context.js";

export type EvaluationResultContent = {
  /**
   * The Amazon Resource Name (ARN) of the evaluator used to generate this result. For custom
   * evaluators, this is the full ARN; for built-in evaluators, this follows the pattern
   * Builtin.{EvaluatorName}.
   */
  evaluatorArn: string;
  /**
   * The unique identifier of the evaluator that produced this result. This matches the evaluatorId
   * provided in the evaluation request and can be used to identify which evaluator generated
   * specific results.
   */
  evaluatorId: string;
  /**
   * The human-readable name of the evaluator used for this evaluation. For built-in evaluators,
   * this is the descriptive name (e.g., "Helpfulness", "Correctness"); for custom evaluators, this
   * is the user-defined name.
   */
  evaluatorName: string;
  /**
   * The name of the dimension that this result scores. This field is set only on results produced
   * by an evaluator that uses a multi-dimensional rating scale, where each dimension is scored
   * independently. For evaluators with a single rating scale, this field is absent.
   */
  evaluationDimensionName?: string;
  /**
   * The detailed explanation provided by the evaluator describing the reasoning behind the assigned
   * score. This qualitative feedback helps understand why specific ratings were given and provides
   * actionable insights for improvement.
   */
  explanation?: string;
  /** Exactly one member is set. */
  context: Context;
  /**
   * The numerical score assigned by the evaluator according to its configured rating scale. For
   * numerical scales, this is a decimal value within the defined range. This field is not allowed
   * for categorical scales.
   */
  value?: number;
  /**
   * The categorical label assigned by the evaluator when using a categorical rating scale. This
   * provides a human-readable description of the evaluation result (e.g., "Excellent", "Good",
   * "Poor") corresponding to the numerical value. For numerical scales, this field is optional and
   * provides a natural language explanation of what the value means (e.g., value 0.5 = "Somewhat
   * Helpful").
   */
  label?: string;
  tokenUsage?: BedrockAgentcoreTokenUsage;
  /**
   * The error message describing what went wrong if the evaluation failed. Provides detailed
   * information about evaluation failures to help diagnose and resolve issues with evaluator
   * configuration or input data.
   */
  errorMessage?: string;
  /**
   * The error code indicating the type of failure that occurred during evaluation. Used to
   * programmatically identify and handle different categories of evaluation errors.
   */
  errorCode?: string;
  /**
   * The list of reference input field names that were provided but not used by the evaluator. Helps
   * identify which ground truth data was not consumed during evaluation.
   */
  ignoredReferenceInputFields?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationResultContentSchema: Schema<EvaluationResultContent> =
  s.object<EvaluationResultContent>(
    {
      evaluatorArn: s.string(),
      evaluatorId: s.string(),
      evaluatorName: s.string(),
      evaluationDimensionName: s.optional(s.string()),
      explanation: s.optional(s.string()),
      context: contextSchema,
      value: s.optional(s.float64()),
      label: s.optional(s.string()),
      tokenUsage: s.optional(s.lazy(() => bedrockAgentcoreTokenUsageSchema)),
      errorMessage: s.optional(s.string()),
      errorCode: s.optional(s.string()),
      ignoredReferenceInputFields: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
