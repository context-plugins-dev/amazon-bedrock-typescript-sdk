import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { documentContentSchema, type DocumentContent } from "./document-content.js";
import { documentMetadataSchema, type DocumentMetadata } from "./document-metadata.js";

export type KnowledgeBaseDocument = {
  metadata?: DocumentMetadata;
  content: DocumentContent;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const knowledgeBaseDocumentSchema: Schema<KnowledgeBaseDocument> = s.object<KnowledgeBaseDocument>(
  {
    metadata: s.optional(s.lazy(() => documentMetadataSchema)),
    content: documentContentSchema,
  },
  { additionalProperties: s.json() },
);
