import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  guardrailChecksPromptAttackCategoryConfigSchema,
  type GuardrailChecksPromptAttackCategoryConfig,
} from "./guardrail-checks-prompt-attack-category-config.js";

export type GuardrailChecksPromptAttackConfig = {
  /** The prompt attack categories to evaluate. */
  categories: GuardrailChecksPromptAttackCategoryConfig[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailChecksPromptAttackConfigSchema: Schema<GuardrailChecksPromptAttackConfig> =
  s.object<GuardrailChecksPromptAttackConfig>(
    {
      categories: s.array(s.lazy(() => guardrailChecksPromptAttackCategoryConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
