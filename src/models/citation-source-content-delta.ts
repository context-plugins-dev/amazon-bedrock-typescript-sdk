import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CitationSourceContentDelta = {
  /** An incremental update to the text content from the source document that is being cited. */
  text?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const citationSourceContentDeltaSchema: Schema<CitationSourceContentDelta> =
  s.object<CitationSourceContentDelta>(
    {
      text: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
