import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RetrievalResultCustomDocumentLocation = {
  /** The ID of the document. */
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retrievalResultCustomDocumentLocationSchema: Schema<RetrievalResultCustomDocumentLocation> =
  s.object<RetrievalResultCustomDocumentLocation>(
    {
      id: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
