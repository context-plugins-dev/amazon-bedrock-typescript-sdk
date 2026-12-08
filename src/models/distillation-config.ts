import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { teacherModelConfigSchema, type TeacherModelConfig } from "./teacher-model-config.js";

export type DistillationConfig = {
  teacherModelConfig: TeacherModelConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const distillationConfigSchema: Schema<DistillationConfig> = s.object<DistillationConfig>(
  {
    teacherModelConfig: teacherModelConfigSchema,
  },
  { additionalProperties: s.json() },
);
