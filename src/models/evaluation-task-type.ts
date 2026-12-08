import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const EvaluationTaskType = {
  Summarization: "Summarization",
  Classification: "Classification",
  QuestionAndAnswer: "QuestionAndAnswer",
  Generation: "Generation",
  Custom: "Custom",
} as const;
export type EvaluationTaskType = (typeof EvaluationTaskType)[keyof typeof EvaluationTaskType] | (string & {});

export const evaluationTaskTypeSchema: EnumSchema<EvaluationTaskType> =
  s.enumOf<EvaluationTaskType>(EvaluationTaskType);
