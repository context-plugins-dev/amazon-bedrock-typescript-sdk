import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningPolicyAnnotatedChunkSchema,
  type AutomatedReasoningPolicyAnnotatedChunk,
} from "./automated-reasoning-policy-annotated-chunk.js";
import {
  automatedReasoningPolicyAtomicStatementSchema,
  type AutomatedReasoningPolicyAtomicStatement,
} from "./automated-reasoning-policy-atomic-statement.js";

export type AutomatedReasoningPolicyReportSourceDocument = {
  /** The name of the source document that was analyzed. */
  documentName: string;
  /**
   * A SHA-256 hash of the document content, used for verification and ensuring the document hasn't
   * changed since analysis.
   */
  documentHash: string;
  /** A unique identifier for this document within the fidelity report. */
  documentId: string;
  /**
   * The list of atomic statements extracted from this document, representing the fundamental units
   * of meaning used for grounding.
   */
  atomicStatements: AutomatedReasoningPolicyAtomicStatement[];
  /**
   * The document's content organized into annotated chunks with line number information for precise
   * referencing.
   */
  documentContent: AutomatedReasoningPolicyAnnotatedChunk[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyReportSourceDocumentSchema: Schema<AutomatedReasoningPolicyReportSourceDocument> =
  s.object<AutomatedReasoningPolicyReportSourceDocument>(
    {
      documentName: s.string(),
      documentHash: s.string(),
      documentId: s.string(),
      atomicStatements: s.array(s.lazy(() => automatedReasoningPolicyAtomicStatementSchema)),
      documentContent: s.array(s.lazy(() => automatedReasoningPolicyAnnotatedChunkSchema)),
    },
    { additionalProperties: s.json() },
  );
