import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeBasedEvaluatorConfigSchema,
  type CodeBasedEvaluatorConfig,
} from "./code-based-evaluator-config.js";
import { derivedEvaluatorConfigSchema, type DerivedEvaluatorConfig } from "./derived-evaluator-config.js";
import {
  llmAsAJudgeEvaluatorConfigSchema,
  type LlmAsAJudgeEvaluatorConfig,
} from "./llm-as-ajudge-evaluator-config.js";

/** Exactly one member is set. */
export type EvaluatorConfig = {
  llmAsAJudge?: LlmAsAJudgeEvaluatorConfig;
  /** Exactly one member is set. */
  codeBased?: CodeBasedEvaluatorConfig;
  derived?: DerivedEvaluatorConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluatorConfigSchema: Schema<EvaluatorConfig> = s.object<EvaluatorConfig>(
  {
    llmAsAJudge: s.optional(s.lazy(() => llmAsAJudgeEvaluatorConfigSchema)),
    codeBased: s.optional(s.lazy(() => codeBasedEvaluatorConfigSchema)),
    derived: s.optional(s.lazy(() => derivedEvaluatorConfigSchema)),
  },
  { additionalProperties: s.json() },
);
