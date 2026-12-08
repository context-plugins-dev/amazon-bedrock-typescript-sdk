import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The MIME type of the document content (e.g., text/plain, application/pdf, text/markdown). */
export const DocumentContentTypeAutomatedReasoningPolicyBuildWorkflowDocument = {
  Pdf: "pdf",
  Txt: "txt",
} as const;
export type DocumentContentTypeAutomatedReasoningPolicyBuildWorkflowDocument =
  | (typeof DocumentContentTypeAutomatedReasoningPolicyBuildWorkflowDocument)[keyof typeof DocumentContentTypeAutomatedReasoningPolicyBuildWorkflowDocument]
  | (string & {});

export const documentContentTypeAutomatedReasoningPolicyBuildWorkflowDocumentSchema: EnumSchema<DocumentContentTypeAutomatedReasoningPolicyBuildWorkflowDocument> =
  s.enumOf<DocumentContentTypeAutomatedReasoningPolicyBuildWorkflowDocument>(
    DocumentContentTypeAutomatedReasoningPolicyBuildWorkflowDocument,
  );
