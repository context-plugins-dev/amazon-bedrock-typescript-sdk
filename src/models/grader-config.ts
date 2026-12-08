import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lambdaGraderConfigSchema, type LambdaGraderConfig } from "./lambda-grader-config.js";

/** Exactly one member is set. */
export type GraderConfig = {
  lambdaGrader?: LambdaGraderConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const graderConfigSchema: Schema<GraderConfig> = s.object<GraderConfig>(
  {
    lambdaGrader: s.optional(s.lazy(() => lambdaGraderConfigSchema)),
  },
  { additionalProperties: s.json() },
);
