import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { guardrailCustomWordSchema, type GuardrailCustomWord } from "./guardrail-custom-word.js";
import { guardrailManagedWordSchema, type GuardrailManagedWord } from "./guardrail-managed-word.js";

export type GuardrailWordPolicyAssessment = {
  /** Custom words in the assessment. */
  customWords: GuardrailCustomWord[];
  /** Managed word lists in the assessment. */
  managedWordLists: GuardrailManagedWord[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailWordPolicyAssessmentSchema: Schema<GuardrailWordPolicyAssessment> =
  s.object<GuardrailWordPolicyAssessment>(
    {
      customWords: s.array(s.lazy(() => guardrailCustomWordSchema)),
      managedWordLists: s.array(s.lazy(() => guardrailManagedWordSchema)),
    },
    { additionalProperties: s.json() },
  );
