import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The kind of evaluator resource. Valid values: Builtin – An Amazon Web Services-managed global
 * evaluator. ThirdParty – An Amazon Web Services-managed global evaluator from a third-party
 * provider. Custom – A customer-created evaluator. CustomCode – A customer-created code-based
 * evaluator. CustomDerived – A customer-created evaluator derived from an existing base evaluator.
 */
export const EvaluatorTypeGetEvaluatorResponse = {
  Builtin: "Builtin",
  ThirdParty: "ThirdParty",
  Custom: "Custom",
  CustomCode: "CustomCode",
  CustomDerived: "CustomDerived",
} as const;
export type EvaluatorTypeGetEvaluatorResponse =
  | (typeof EvaluatorTypeGetEvaluatorResponse)[keyof typeof EvaluatorTypeGetEvaluatorResponse]
  | (string & {});

export const evaluatorTypeGetEvaluatorResponseSchema: EnumSchema<EvaluatorTypeGetEvaluatorResponse> =
  s.enumOf<EvaluatorTypeGetEvaluatorResponse>(EvaluatorTypeGetEvaluatorResponse);
