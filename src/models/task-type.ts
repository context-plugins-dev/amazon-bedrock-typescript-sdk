import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The the type of task you want to evaluate for your evaluation job. This applies only to model
 * evaluation jobs and is ignored for knowledge base evaluation jobs.
 */
export const TaskType = {
  Summarization: "Summarization",
  Classification: "Classification",
  QuestionAndAnswer: "QuestionAndAnswer",
  Generation: "Generation",
  Custom: "Custom",
} as const;
export type TaskType = (typeof TaskType)[keyof typeof TaskType] | (string & {});

export const taskTypeSchema: EnumSchema<TaskType> = s.enumOf<TaskType>(TaskType);
