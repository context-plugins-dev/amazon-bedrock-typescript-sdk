import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The instruction field this entry is about. Present on review rejections of a specific field;
 * absent when the failure applies to the whole review, because a client-side execution failure or a
 * service fault has no single field.
 */
export const FieldName = {
  RetrievalGuidance: "RETRIEVAL_GUIDANCE",
  Persona: "PERSONA",
  AnswerFormat: "ANSWER_FORMAT",
  AnswerPolicy: "ANSWER_POLICY",
} as const;
export type FieldName = (typeof FieldName)[keyof typeof FieldName] | (string & {});

export const fieldNameSchema: EnumSchema<FieldName> = s.enumOf<FieldName>(FieldName);
