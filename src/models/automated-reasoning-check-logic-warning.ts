import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningLogicStatementSchema,
  type AutomatedReasoningLogicStatement,
} from "./automated-reasoning-logic-statement.js";
import { typeAlwaysfalseSchema, type TypeAlwaysfalse } from "./type-alwaysfalse.js";

export type AutomatedReasoningCheckLogicWarning = {
  /**
   * The category of the detected logical issue, such as statements that are always true or always
   * false.
   */
  type?: TypeAlwaysfalse;
  /** The logical statements that serve as premises under which the claims are validated. */
  premises?: AutomatedReasoningLogicStatement[];
  /** The logical statements that are validated while assuming the policy and premises. */
  claims?: AutomatedReasoningLogicStatement[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningCheckLogicWarningSchema: Schema<AutomatedReasoningCheckLogicWarning> =
  s.object<AutomatedReasoningCheckLogicWarning>(
    {
      type: s.optional(s.lazy(() => typeAlwaysfalseSchema)),
      premises: s.optional(s.array(s.lazy(() => automatedReasoningLogicStatementSchema))),
      claims: s.optional(s.array(s.lazy(() => automatedReasoningLogicStatementSchema))),
    },
    { additionalProperties: s.json() },
  );
