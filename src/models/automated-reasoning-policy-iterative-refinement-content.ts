import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningPolicyBuildWorkflowDocumentSchema,
  type AutomatedReasoningPolicyBuildWorkflowDocument,
} from "./automated-reasoning-policy-build-workflow-document.js";

export type AutomatedReasoningPolicyIterativeRefinementContent = {
  /**
   * Source documents used for iterative policy refinement. These documents provide context for
   * refining the policy definition.
   */
  documents: AutomatedReasoningPolicyBuildWorkflowDocument[];
  /**
   * Optional feedback to guide the iterative refinement workflow. Provide specific instructions or
   * constraints for policy refinement.
   */
  feedback?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyIterativeRefinementContentSchema: Schema<AutomatedReasoningPolicyIterativeRefinementContent> =
  s.object<AutomatedReasoningPolicyIterativeRefinementContent>(
    {
      documents: s.array(s.lazy(() => automatedReasoningPolicyBuildWorkflowDocumentSchema)),
      feedback: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
