import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  guardrailAutomatedReasoningScenarioSchema,
  type GuardrailAutomatedReasoningScenario,
} from "./guardrail-automated-reasoning-scenario.js";
import {
  guardrailAutomatedReasoningTranslationOptionSchema,
  type GuardrailAutomatedReasoningTranslationOption,
} from "./guardrail-automated-reasoning-translation-option.js";

export type GuardrailAutomatedReasoningTranslationAmbiguousFinding = {
  /** Different logical interpretations that were detected during translation of the input. */
  options?: GuardrailAutomatedReasoningTranslationOption[];
  /** Scenarios showing how the different translation options differ in meaning. */
  differenceScenarios?: GuardrailAutomatedReasoningScenario[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailAutomatedReasoningTranslationAmbiguousFindingSchema: Schema<GuardrailAutomatedReasoningTranslationAmbiguousFinding> =
  s.object<GuardrailAutomatedReasoningTranslationAmbiguousFinding>(
    {
      options: s.optional(s.array(s.lazy(() => guardrailAutomatedReasoningTranslationOptionSchema))),
      differenceScenarios: s.optional(s.array(s.lazy(() => guardrailAutomatedReasoningScenarioSchema))),
    },
    { additionalProperties: s.json() },
  );
