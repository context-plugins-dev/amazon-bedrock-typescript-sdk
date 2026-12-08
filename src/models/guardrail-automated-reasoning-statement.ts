import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GuardrailAutomatedReasoningStatement = {
  /** The formal logical representation of the statement. */
  logic?: string;
  /** The natural language explanation of the logical statement. */
  naturalLanguage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailAutomatedReasoningStatementSchema: Schema<GuardrailAutomatedReasoningStatement> =
  s.object<GuardrailAutomatedReasoningStatement>(
    {
      logic: s.optional(s.string()),
      naturalLanguage: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
