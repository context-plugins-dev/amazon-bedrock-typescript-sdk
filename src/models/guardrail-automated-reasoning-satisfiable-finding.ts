import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  guardrailAutomatedReasoningLogicWarningSchema,
  type GuardrailAutomatedReasoningLogicWarning,
} from "./guardrail-automated-reasoning-logic-warning.js";
import {
  guardrailAutomatedReasoningScenarioSchema,
  type GuardrailAutomatedReasoningScenario,
} from "./guardrail-automated-reasoning-scenario.js";
import {
  guardrailAutomatedReasoningTranslationSchema,
  type GuardrailAutomatedReasoningTranslation,
} from "./guardrail-automated-reasoning-translation.js";

export type GuardrailAutomatedReasoningSatisfiableFinding = {
  translation?: GuardrailAutomatedReasoningTranslation;
  claimsTrueScenario?: GuardrailAutomatedReasoningScenario;
  claimsFalseScenario?: GuardrailAutomatedReasoningScenario;
  logicWarning?: GuardrailAutomatedReasoningLogicWarning;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailAutomatedReasoningSatisfiableFindingSchema: Schema<GuardrailAutomatedReasoningSatisfiableFinding> =
  s.object<GuardrailAutomatedReasoningSatisfiableFinding>(
    {
      translation: s.optional(s.lazy(() => guardrailAutomatedReasoningTranslationSchema)),
      claimsTrueScenario: s.optional(s.lazy(() => guardrailAutomatedReasoningScenarioSchema)),
      claimsFalseScenario: s.optional(s.lazy(() => guardrailAutomatedReasoningScenarioSchema)),
      logicWarning: s.optional(s.lazy(() => guardrailAutomatedReasoningLogicWarningSchema)),
    },
    { additionalProperties: s.json() },
  );
