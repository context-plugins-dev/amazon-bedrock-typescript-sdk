import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether the evaluation job is for evaluating a model or evaluating a knowledge base
 * (retrieval and response generation).
 */
export const ApplicationType = {
  ModelEvaluation: "ModelEvaluation",
  RagEvaluation: "RagEvaluation",
} as const;
export type ApplicationType = (typeof ApplicationType)[keyof typeof ApplicationType] | (string & {});

export const applicationTypeSchema: EnumSchema<ApplicationType> = s.enumOf<ApplicationType>(ApplicationType);
