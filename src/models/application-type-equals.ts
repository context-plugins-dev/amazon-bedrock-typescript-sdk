import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ApplicationTypeEquals = {
  ModelEvaluation: "ModelEvaluation",
  RagEvaluation: "RagEvaluation",
} as const;
export type ApplicationTypeEquals =
  | (typeof ApplicationTypeEquals)[keyof typeof ApplicationTypeEquals]
  | (string & {});

export const applicationTypeEqualsSchema: EnumSchema<ApplicationTypeEquals> =
  s.enumOf<ApplicationTypeEquals>(ApplicationTypeEquals);
