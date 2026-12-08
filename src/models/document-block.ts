import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { citationsConfigSchema, type CitationsConfig } from "./citations-config.js";
import { documentSourceSchema, type DocumentSource } from "./document-source.js";
import { formatDocumentBlockSchema, type FormatDocumentBlock } from "./format-document-block.js";

export type DocumentBlock = {
  /** The format of a document, or its extension. */
  format?: FormatDocumentBlock;
  /**
   * A name for the document. The name can only contain the following characters: Alphanumeric
   * characters Whitespace characters (no more than one in a row) Hyphens Parentheses Square
   * brackets This field is vulnerable to prompt injections, because the model might inadvertently
   * interpret it as instructions. Therefore, we recommend that you specify a neutral name.
   */
  name: string;
  /** Exactly one member is set. */
  source: DocumentSource;
  /**
   * Contextual information about how the document should be processed or interpreted by the model
   * when generating citations.
   */
  context?: string;
  citations?: CitationsConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const documentBlockSchema: Schema<DocumentBlock> = s.object<DocumentBlock>(
  {
    format: s.optional(s.lazy(() => formatDocumentBlockSchema)),
    name: s.string(),
    source: documentSourceSchema,
    context: s.optional(s.string()),
    citations: s.optional(s.lazy(() => citationsConfigSchema)),
  },
  { additionalProperties: s.json() },
);
