import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningCheckLogicWarningSchema,
  type AutomatedReasoningCheckLogicWarning,
} from "./automated-reasoning-check-logic-warning.js";
import {
  automatedReasoningCheckRuleSchema,
  type AutomatedReasoningCheckRule,
} from "./automated-reasoning-check-rule.js";
import {
  automatedReasoningCheckScenarioSchema,
  type AutomatedReasoningCheckScenario,
} from "./automated-reasoning-check-scenario.js";
import {
  automatedReasoningCheckTranslationSchema,
  type AutomatedReasoningCheckTranslation,
} from "./automated-reasoning-check-translation.js";

export type AutomatedReasoningCheckValidFinding = {
  translation?: AutomatedReasoningCheckTranslation;
  claimsTrueScenario?: AutomatedReasoningCheckScenario;
  /** The automated reasoning policy rules that support why this result is considered valid. */
  supportingRules?: AutomatedReasoningCheckRule[];
  logicWarning?: AutomatedReasoningCheckLogicWarning;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningCheckValidFindingSchema: Schema<AutomatedReasoningCheckValidFinding> =
  s.object<AutomatedReasoningCheckValidFinding>(
    {
      translation: s.optional(s.lazy(() => automatedReasoningCheckTranslationSchema)),
      claimsTrueScenario: s.optional(s.lazy(() => automatedReasoningCheckScenarioSchema)),
      supportingRules: s.optional(s.array(s.lazy(() => automatedReasoningCheckRuleSchema))),
      logicWarning: s.optional(s.lazy(() => automatedReasoningCheckLogicWarningSchema)),
    },
    { additionalProperties: s.json() },
  );
