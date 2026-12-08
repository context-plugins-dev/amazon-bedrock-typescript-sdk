import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  documentContentTypeAmazonBedrockOperationsApiSchema,
  type DocumentContentTypeAmazonBedrockOperationsApi,
} from "./document-content-type-amazon-bedrock-operations-api.js";

export type AutomatedReasoningPolicySourceDocument = {
  /** The raw content of the source document as a binary blob. */
  document: string;
  /** The MIME type of the document (e.g., application/pdf, text/plain). */
  documentContentType: DocumentContentTypeAmazonBedrockOperationsApi;
  /** The name of the source document for identification purposes. */
  documentName: string;
  /** An optional description providing context about the document's content and purpose. */
  documentDescription?: string;
  /** A SHA-256 hash of the document content, used for verification and integrity checking. */
  documentHash: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicySourceDocumentSchema: Schema<AutomatedReasoningPolicySourceDocument> =
  s.object<AutomatedReasoningPolicySourceDocument>(
    {
      document: s.string(),
      documentContentType: documentContentTypeAmazonBedrockOperationsApiSchema,
      documentName: s.string(),
      documentDescription: s.optional(s.string()),
      documentHash: s.string(),
    },
    { additionalProperties: s.json() },
  );
