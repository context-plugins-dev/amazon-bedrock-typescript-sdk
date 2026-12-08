import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  guardrailAutomatedReasoningLogicWarningSchema,
  type GuardrailAutomatedReasoningLogicWarning,
} from "./guardrail-automated-reasoning-logic-warning.js";
import {
  guardrailAutomatedReasoningRuleSchema,
  type GuardrailAutomatedReasoningRule,
} from "./guardrail-automated-reasoning-rule.js";
import {
  guardrailAutomatedReasoningScenarioSchema,
  type GuardrailAutomatedReasoningScenario,
} from "./guardrail-automated-reasoning-scenario.js";
import {
  guardrailAutomatedReasoningTranslationSchema,
  type GuardrailAutomatedReasoningTranslation,
} from "./guardrail-automated-reasoning-translation.js";

export type GuardrailAutomatedReasoningValidFinding = {
  translation?: GuardrailAutomatedReasoningTranslation;
  claimsTrueScenario?: GuardrailAutomatedReasoningScenario;
  /** The automated reasoning policy rules that support why this result is considered valid. */
  supportingRules?: GuardrailAutomatedReasoningRule[];
  logicWarning?: GuardrailAutomatedReasoningLogicWarning;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailAutomatedReasoningValidFindingSchema: Schema<GuardrailAutomatedReasoningValidFinding> =
  s.object<GuardrailAutomatedReasoningValidFinding>(
    {
      translation: s.optional(s.lazy(() => guardrailAutomatedReasoningTranslationSchema)),
      claimsTrueScenario: s.optional(s.lazy(() => guardrailAutomatedReasoningScenarioSchema)),
      supportingRules: s.optional(s.array(s.lazy(() => guardrailAutomatedReasoningRuleSchema))),
      logicWarning: s.optional(s.lazy(() => guardrailAutomatedReasoningLogicWarningSchema)),
    },
    { additionalProperties: s.json() },
  );
