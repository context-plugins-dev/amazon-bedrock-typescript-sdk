import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  guardrailAutomatedReasoningStatementSchema,
  type GuardrailAutomatedReasoningStatement,
} from "./guardrail-automated-reasoning-statement.js";

export type GuardrailAutomatedReasoningScenario = {
  /** List of logical assignments and statements that define this scenario. */
  statements?: GuardrailAutomatedReasoningStatement[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailAutomatedReasoningScenarioSchema: Schema<GuardrailAutomatedReasoningScenario> =
  s.object<GuardrailAutomatedReasoningScenario>(
    {
      statements: s.optional(s.array(s.lazy(() => guardrailAutomatedReasoningStatementSchema))),
    },
    { additionalProperties: s.json() },
  );
