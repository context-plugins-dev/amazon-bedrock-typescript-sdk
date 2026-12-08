import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TeacherModelConfig = {
  /** The identifier of the teacher model. */
  teacherModelIdentifier: string;
  /**
   * The maximum number of tokens requested when the customization job invokes the teacher model.
   */
  maxResponseLengthForInference?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const teacherModelConfigSchema: Schema<TeacherModelConfig> = s.object<TeacherModelConfig>(
  {
    teacherModelIdentifier: s.string(),
    maxResponseLengthForInference: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
