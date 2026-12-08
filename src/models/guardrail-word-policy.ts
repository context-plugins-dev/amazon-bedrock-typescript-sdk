import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { guardrailManagedWordsSchema, type GuardrailManagedWords } from "./guardrail-managed-words.js";
import { guardrailWordSchema, type GuardrailWord } from "./guardrail-word.js";

export type GuardrailWordPolicy = {
  /** A list of words configured for the guardrail. */
  words?: GuardrailWord[];
  /** A list of managed words configured for the guardrail. */
  managedWordLists?: GuardrailManagedWords[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailWordPolicySchema: Schema<GuardrailWordPolicy> = s.object<GuardrailWordPolicy>(
  {
    words: s.optional(s.array(s.lazy(() => guardrailWordSchema))),
    managedWordLists: s.optional(s.array(s.lazy(() => guardrailManagedWordsSchema))),
  },
  { additionalProperties: s.json() },
);
