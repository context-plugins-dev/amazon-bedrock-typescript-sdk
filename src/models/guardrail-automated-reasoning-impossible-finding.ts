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
  guardrailAutomatedReasoningTranslationSchema,
  type GuardrailAutomatedReasoningTranslation,
} from "./guardrail-automated-reasoning-translation.js";

export type GuardrailAutomatedReasoningImpossibleFinding = {
  translation?: GuardrailAutomatedReasoningTranslation;
  /**
   * The automated reasoning policy rules that contradict the claims and/or premises in the input.
   */
  contradictingRules?: GuardrailAutomatedReasoningRule[];
  logicWarning?: GuardrailAutomatedReasoningLogicWarning;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailAutomatedReasoningImpossibleFindingSchema: Schema<GuardrailAutomatedReasoningImpossibleFinding> =
  s.object<GuardrailAutomatedReasoningImpossibleFinding>(
    {
      translation: s.optional(s.lazy(() => guardrailAutomatedReasoningTranslationSchema)),
      contradictingRules: s.optional(s.array(s.lazy(() => guardrailAutomatedReasoningRuleSchema))),
      logicWarning: s.optional(s.lazy(() => guardrailAutomatedReasoningLogicWarningSchema)),
    },
    { additionalProperties: s.json() },
  );
