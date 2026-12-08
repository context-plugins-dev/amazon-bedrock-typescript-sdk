import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningPolicyBuildWorkflowDocumentSchema,
  type AutomatedReasoningPolicyBuildWorkflowDocument,
} from "./automated-reasoning-policy-build-workflow-document.js";
import {
  automatedReasoningPolicyBuildWorkflowRepairContentSchema,
  type AutomatedReasoningPolicyBuildWorkflowRepairContent,
} from "./automated-reasoning-policy-build-workflow-repair-content.js";
import {
  automatedReasoningPolicyGenerateFidelityReportContentSchema,
  type AutomatedReasoningPolicyGenerateFidelityReportContent,
} from "./automated-reasoning-policy-generate-fidelity-report-content.js";
import {
  automatedReasoningPolicyIterativeRefinementContentSchema,
  type AutomatedReasoningPolicyIterativeRefinementContent,
} from "./automated-reasoning-policy-iterative-refinement-content.js";

/** Exactly one member is set. */
export type AutomatedReasoningPolicyWorkflowTypeContent = {
  /** The list of documents to be processed in a document ingestion workflow. */
  documents?: AutomatedReasoningPolicyBuildWorkflowDocument[];
  policyRepairAssets?: AutomatedReasoningPolicyBuildWorkflowRepairContent;
  /** Exactly one member is set. */
  generateFidelityReportContent?: AutomatedReasoningPolicyGenerateFidelityReportContent;
  iterativeRefinementContent?: AutomatedReasoningPolicyIterativeRefinementContent;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyWorkflowTypeContentSchema: Schema<AutomatedReasoningPolicyWorkflowTypeContent> =
  s.object<AutomatedReasoningPolicyWorkflowTypeContent>(
    {
      documents: s.optional(s.array(s.lazy(() => automatedReasoningPolicyBuildWorkflowDocumentSchema))),
      policyRepairAssets: s.optional(s.lazy(() => automatedReasoningPolicyBuildWorkflowRepairContentSchema)),
      generateFidelityReportContent: s.optional(
        s.lazy(() => automatedReasoningPolicyGenerateFidelityReportContentSchema),
      ),
      iterativeRefinementContent: s.optional(
        s.lazy(() => automatedReasoningPolicyIterativeRefinementContentSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
