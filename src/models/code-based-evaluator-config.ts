import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lambdaEvaluatorConfigSchema, type LambdaEvaluatorConfig } from "./lambda-evaluator-config.js";

/** Exactly one member is set. */
export type CodeBasedEvaluatorConfig = {
  lambdaConfig?: LambdaEvaluatorConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codeBasedEvaluatorConfigSchema: Schema<CodeBasedEvaluatorConfig> =
  s.object<CodeBasedEvaluatorConfig>(
    {
      lambdaConfig: s.optional(s.lazy(() => lambdaEvaluatorConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
