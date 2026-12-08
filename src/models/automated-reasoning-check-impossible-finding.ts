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
  automatedReasoningCheckTranslationSchema,
  type AutomatedReasoningCheckTranslation,
} from "./automated-reasoning-check-translation.js";

export type AutomatedReasoningCheckImpossibleFinding = {
  translation?: AutomatedReasoningCheckTranslation;
  /**
   * The automated reasoning policy rules that contradict the claims and/or premises in the input.
   */
  contradictingRules?: AutomatedReasoningCheckRule[];
  logicWarning?: AutomatedReasoningCheckLogicWarning;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningCheckImpossibleFindingSchema: Schema<AutomatedReasoningCheckImpossibleFinding> =
  s.object<AutomatedReasoningCheckImpossibleFinding>(
    {
      translation: s.optional(s.lazy(() => automatedReasoningCheckTranslationSchema)),
      contradictingRules: s.optional(s.array(s.lazy(() => automatedReasoningCheckRuleSchema))),
      logicWarning: s.optional(s.lazy(() => automatedReasoningCheckLogicWarningSchema)),
    },
    { additionalProperties: s.json() },
  );
