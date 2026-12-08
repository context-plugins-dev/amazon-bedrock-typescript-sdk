import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  guardrailAutomatedReasoningStatementSchema,
  type GuardrailAutomatedReasoningStatement,
} from "./guardrail-automated-reasoning-statement.js";
import {
  typeGuardrailAutomatedReasoningLogicWarningSchema,
  type TypeGuardrailAutomatedReasoningLogicWarning,
} from "./type-guardrail-automated-reasoning-logic-warning.js";

export type GuardrailAutomatedReasoningLogicWarning = {
  /**
   * The category of the detected logical issue, such as statements that are always true or always
   * false.
   */
  type?: TypeGuardrailAutomatedReasoningLogicWarning;
  /** The logical statements that serve as premises under which the claims are validated. */
  premises?: GuardrailAutomatedReasoningStatement[];
  /** The logical statements that are validated while assuming the policy and premises. */
  claims?: GuardrailAutomatedReasoningStatement[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailAutomatedReasoningLogicWarningSchema: Schema<GuardrailAutomatedReasoningLogicWarning> =
  s.object<GuardrailAutomatedReasoningLogicWarning>(
    {
      type: s.optional(s.lazy(() => typeGuardrailAutomatedReasoningLogicWarningSchema)),
      premises: s.optional(s.array(s.lazy(() => guardrailAutomatedReasoningStatementSchema))),
      claims: s.optional(s.array(s.lazy(() => guardrailAutomatedReasoningStatementSchema))),
    },
    { additionalProperties: s.json() },
  );
