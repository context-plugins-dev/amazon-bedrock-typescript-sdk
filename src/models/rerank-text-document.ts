import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RerankTextDocument = {
  /** The text of the document. */
  text?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rerankTextDocumentSchema: Schema<RerankTextDocument> = s.object<RerankTextDocument>(
  {
    text: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
