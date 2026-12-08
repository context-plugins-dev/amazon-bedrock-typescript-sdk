import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of evaluator, indicating whether it is a built-in evaluator provided by the service or a
 * custom evaluator created by the user.
 */
export const EvaluatorType = {
  Builtin: "Builtin",
  ThirdParty: "ThirdParty",
  Custom: "Custom",
  CustomCode: "CustomCode",
  CustomDerived: "CustomDerived",
} as const;
export type EvaluatorType = (typeof EvaluatorType)[keyof typeof EvaluatorType] | (string & {});

export const evaluatorTypeSchema: EnumSchema<EvaluatorType> = s.enumOf<EvaluatorType>(EvaluatorType);
