import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  documentContentTypeAutomatedReasoningPolicyBuildWorkflowDocumentSchema,
  type DocumentContentTypeAutomatedReasoningPolicyBuildWorkflowDocument,
} from "./document-content-type-automated-reasoning-policy-build-workflow-document.js";

export type AutomatedReasoningPolicyBuildWorkflowDocument = {
  /**
   * The actual content of the source document that will be analyzed to extract policy rules and
   * concepts.
   */
  document: string;
  /** The MIME type of the document content (e.g., text/plain, application/pdf, text/markdown). */
  documentContentType: DocumentContentTypeAutomatedReasoningPolicyBuildWorkflowDocument;
  /** A descriptive name for the document that helps identify its purpose and content. */
  documentName: string;
  /**
   * A detailed description of the document's content and how it should be used in the policy
   * generation process.
   */
  documentDescription?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyBuildWorkflowDocumentSchema: Schema<AutomatedReasoningPolicyBuildWorkflowDocument> =
  s.object<AutomatedReasoningPolicyBuildWorkflowDocument>(
    {
      document: s.string(),
      documentContentType: documentContentTypeAutomatedReasoningPolicyBuildWorkflowDocumentSchema,
      documentName: s.string(),
      documentDescription: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
