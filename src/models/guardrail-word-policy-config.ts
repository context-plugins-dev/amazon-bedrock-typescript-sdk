import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  guardrailManagedWordsConfigSchema,
  type GuardrailManagedWordsConfig,
} from "./guardrail-managed-words-config.js";
import { guardrailWordConfigSchema, type GuardrailWordConfig } from "./guardrail-word-config.js";

export type GuardrailWordPolicyConfig = {
  /** A list of words to configure for the guardrail. */
  wordsConfig?: GuardrailWordConfig[];
  /** A list of managed words to configure for the guardrail. */
  managedWordListsConfig?: GuardrailManagedWordsConfig[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailWordPolicyConfigSchema: Schema<GuardrailWordPolicyConfig> =
  s.object<GuardrailWordPolicyConfig>(
    {
      wordsConfig: s.optional(s.array(s.lazy(() => guardrailWordConfigSchema))),
      managedWordListsConfig: s.optional(s.array(s.lazy(() => guardrailManagedWordsConfigSchema))),
    },
    { additionalProperties: s.json() },
  );
