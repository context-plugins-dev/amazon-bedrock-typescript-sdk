import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  categoryGuardrailChecksPromptAttackCategoryConfigSchema,
  type CategoryGuardrailChecksPromptAttackCategoryConfig,
} from "./category-guardrail-checks-prompt-attack-category-config.js";

export type GuardrailChecksPromptAttackCategoryConfig = {
  /** The prompt attack category to evaluate. */
  category: CategoryGuardrailChecksPromptAttackCategoryConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailChecksPromptAttackCategoryConfigSchema: Schema<GuardrailChecksPromptAttackCategoryConfig> =
  s.object<GuardrailChecksPromptAttackCategoryConfig>(
    {
      category: categoryGuardrailChecksPromptAttackCategoryConfigSchema,
    },
    { additionalProperties: s.json() },
  );
