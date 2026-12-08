import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningCheckScenarioSchema,
  type AutomatedReasoningCheckScenario,
} from "./automated-reasoning-check-scenario.js";
import {
  automatedReasoningCheckTranslationOptionSchema,
  type AutomatedReasoningCheckTranslationOption,
} from "./automated-reasoning-check-translation-option.js";

export type AutomatedReasoningCheckTranslationAmbiguousFinding = {
  /** Different logical interpretations that were detected during translation of the input. */
  options?: AutomatedReasoningCheckTranslationOption[];
  /** Scenarios showing how the different translation options differ in meaning. */
  differenceScenarios?: AutomatedReasoningCheckScenario[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningCheckTranslationAmbiguousFindingSchema: Schema<AutomatedReasoningCheckTranslationAmbiguousFinding> =
  s.object<AutomatedReasoningCheckTranslationAmbiguousFinding>(
    {
      options: s.optional(s.array(s.lazy(() => automatedReasoningCheckTranslationOptionSchema))),
      differenceScenarios: s.optional(s.array(s.lazy(() => automatedReasoningCheckScenarioSchema))),
    },
    { additionalProperties: s.json() },
  );
