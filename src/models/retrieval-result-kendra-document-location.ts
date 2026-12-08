import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RetrievalResultKendraDocumentLocation = {
  /** The document's uri. */
  uri?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retrievalResultKendraDocumentLocationSchema: Schema<RetrievalResultKendraDocumentLocation> =
  s.object<RetrievalResultKendraDocumentLocation>(
    {
      uri: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
