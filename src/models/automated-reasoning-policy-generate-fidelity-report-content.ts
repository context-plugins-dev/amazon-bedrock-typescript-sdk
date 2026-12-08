import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningPolicyBuildWorkflowDocumentSchema,
  type AutomatedReasoningPolicyBuildWorkflowDocument,
} from "./automated-reasoning-policy-build-workflow-document.js";

/** Exactly one member is set. */
export type AutomatedReasoningPolicyGenerateFidelityReportContent = {
  /**
   * Source documents to analyze for generating a new fidelity report. The documents will be
   * processed to create atomic statements and grounding information.
   */
  documents?: AutomatedReasoningPolicyBuildWorkflowDocument[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyGenerateFidelityReportContentSchema: Schema<AutomatedReasoningPolicyGenerateFidelityReportContent> =
  s.object<AutomatedReasoningPolicyGenerateFidelityReportContent>(
    {
      documents: s.optional(s.array(s.lazy(() => automatedReasoningPolicyBuildWorkflowDocumentSchema))),
    },
    { additionalProperties: s.json() },
  );
