import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AutomatedReasoningLogicStatement = {
  /**
   * The formal logic representation of the statement using mathematical notation and logical
   * operators.
   */
  logic: string;
  /**
   * The natural language representation of the logical statement, providing a human-readable
   * interpretation of the formal logic.
   */
  naturalLanguage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningLogicStatementSchema: Schema<AutomatedReasoningLogicStatement> =
  s.object<AutomatedReasoningLogicStatement>(
    {
      logic: s.string(),
      naturalLanguage: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
