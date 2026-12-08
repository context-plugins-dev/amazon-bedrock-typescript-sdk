import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningCheckLogicWarningSchema,
  type AutomatedReasoningCheckLogicWarning,
} from "./automated-reasoning-check-logic-warning.js";
import {
  automatedReasoningCheckScenarioSchema,
  type AutomatedReasoningCheckScenario,
} from "./automated-reasoning-check-scenario.js";
import {
  automatedReasoningCheckTranslationSchema,
  type AutomatedReasoningCheckTranslation,
} from "./automated-reasoning-check-translation.js";

export type AutomatedReasoningCheckSatisfiableFinding = {
  translation?: AutomatedReasoningCheckTranslation;
  claimsTrueScenario?: AutomatedReasoningCheckScenario;
  claimsFalseScenario?: AutomatedReasoningCheckScenario;
  logicWarning?: AutomatedReasoningCheckLogicWarning;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningCheckSatisfiableFindingSchema: Schema<AutomatedReasoningCheckSatisfiableFinding> =
  s.object<AutomatedReasoningCheckSatisfiableFinding>(
    {
      translation: s.optional(s.lazy(() => automatedReasoningCheckTranslationSchema)),
      claimsTrueScenario: s.optional(s.lazy(() => automatedReasoningCheckScenarioSchema)),
      claimsFalseScenario: s.optional(s.lazy(() => automatedReasoningCheckScenarioSchema)),
      logicWarning: s.optional(s.lazy(() => automatedReasoningCheckLogicWarningSchema)),
    },
    { additionalProperties: s.json() },
  );
