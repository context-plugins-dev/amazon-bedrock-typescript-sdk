import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  guardrailAutomatedReasoningTranslationSchema,
  type GuardrailAutomatedReasoningTranslation,
} from "./guardrail-automated-reasoning-translation.js";

export type GuardrailAutomatedReasoningTranslationOption = {
  /** Example translations that provide this possible interpretation of the input. */
  translations?: GuardrailAutomatedReasoningTranslation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailAutomatedReasoningTranslationOptionSchema: Schema<GuardrailAutomatedReasoningTranslationOption> =
  s.object<GuardrailAutomatedReasoningTranslationOption>(
    {
      translations: s.optional(s.array(s.lazy(() => guardrailAutomatedReasoningTranslationSchema))),
    },
    { additionalProperties: s.json() },
  );
