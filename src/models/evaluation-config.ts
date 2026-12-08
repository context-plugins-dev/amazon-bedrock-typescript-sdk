import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedEvaluationConfigSchema,
  type AutomatedEvaluationConfig,
} from "./automated-evaluation-config.js";
import { humanEvaluationConfigSchema, type HumanEvaluationConfig } from "./human-evaluation-config.js";

/** Exactly one member is set. */
export type EvaluationConfig = {
  automated?: AutomatedEvaluationConfig;
  human?: HumanEvaluationConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationConfigSchema: Schema<EvaluationConfig> = s.object<EvaluationConfig>(
  {
    automated: s.optional(s.lazy(() => automatedEvaluationConfigSchema)),
    human: s.optional(s.lazy(() => humanEvaluationConfigSchema)),
  },
  { additionalProperties: s.json() },
);
