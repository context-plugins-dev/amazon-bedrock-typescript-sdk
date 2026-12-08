import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningLogicStatementSchema,
  type AutomatedReasoningLogicStatement,
} from "./automated-reasoning-logic-statement.js";

export type AutomatedReasoningCheckScenario = {
  /** List of logical assignments and statements that define this scenario. */
  statements?: AutomatedReasoningLogicStatement[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningCheckScenarioSchema: Schema<AutomatedReasoningCheckScenario> =
  s.object<AutomatedReasoningCheckScenario>(
    {
      statements: s.optional(s.array(s.lazy(() => automatedReasoningLogicStatementSchema))),
    },
    { additionalProperties: s.json() },
  );
