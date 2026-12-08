import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningPolicyReportSourceDocumentSchema,
  type AutomatedReasoningPolicyReportSourceDocument,
} from "./automated-reasoning-policy-report-source-document.js";
import {
  automatedReasoningPolicyRuleReportSchema,
  type AutomatedReasoningPolicyRuleReport,
} from "./automated-reasoning-policy-rule-report.js";
import {
  automatedReasoningPolicyVariableReportSchema,
  type AutomatedReasoningPolicyVariableReport,
} from "./automated-reasoning-policy-variable-report.js";

export type AutomatedReasoningPolicyFidelityReport = {
  /**
   * A score from 0.0 to 1.0 indicating how well the policy covers the statements in the source
   * documents. A higher score means more of the source content is represented in the policy.
   */
  coverageScore: number;
  /**
   * A score from 0.0 to 1.0 indicating how accurate the policy rules are relative to the source
   * documents. A higher score means the policy rules more faithfully represent the source material.
   */
  accuracyScore: number;
  /**
   * A mapping from rule identifiers to detailed fidelity reports for each rule, showing which
   * source statements ground each rule and how accurate it is.
   */
  ruleReports: Record<string, AutomatedReasoningPolicyRuleReport>;
  /**
   * A mapping from variable names to detailed fidelity reports for each variable, showing which
   * source statements ground each variable and how accurate it is.
   */
  variableReports: Record<string, AutomatedReasoningPolicyVariableReport>;
  /**
   * A list of source documents with their content broken down into atomic statements and annotated
   * with line numbers for precise referencing.
   */
  documentSources: AutomatedReasoningPolicyReportSourceDocument[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyFidelityReportSchema: Schema<AutomatedReasoningPolicyFidelityReport> =
  s.object<AutomatedReasoningPolicyFidelityReport>(
    {
      coverageScore: s.float64(),
      accuracyScore: s.float64(),
      ruleReports: s.record(
        s.string(),
        s.lazy(() => automatedReasoningPolicyRuleReportSchema),
      ),
      variableReports: s.record(
        s.string(),
        s.lazy(() => automatedReasoningPolicyVariableReportSchema),
      ),
      documentSources: s.array(s.lazy(() => automatedReasoningPolicyReportSourceDocumentSchema)),
    },
    { additionalProperties: s.json() },
  );
