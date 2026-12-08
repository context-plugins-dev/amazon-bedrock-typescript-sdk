import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningPolicyStatementReferenceSchema,
  type AutomatedReasoningPolicyStatementReference,
} from "./automated-reasoning-policy-statement-reference.js";

export type AutomatedReasoningPolicyVariableReport = {
  /** The name of the policy variable being analyzed in this report. */
  policyVariable: string;
  /**
   * References to statements from the source documents that provide the basis or justification for
   * this variable.
   */
  groundingStatements?: AutomatedReasoningPolicyStatementReference[];
  /**
   * Explanations describing how the source statements support and justify this specific variable
   * definition.
   */
  groundingJustifications?: string[];
  /**
   * A score from 0.0 to 1.0 indicating how accurately this variable represents concepts from the
   * source material.
   */
  accuracyScore?: number;
  /**
   * A textual explanation of the accuracy score, describing why the variable received this
   * particular accuracy rating.
   */
  accuracyJustification?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyVariableReportSchema: Schema<AutomatedReasoningPolicyVariableReport> =
  s.object<AutomatedReasoningPolicyVariableReport>(
    {
      policyVariable: s.string(),
      groundingStatements: s.optional(
        s.array(s.lazy(() => automatedReasoningPolicyStatementReferenceSchema)),
      ),
      groundingJustifications: s.optional(s.array(s.string())),
      accuracyScore: s.optional(s.float64()),
      accuracyJustification: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
