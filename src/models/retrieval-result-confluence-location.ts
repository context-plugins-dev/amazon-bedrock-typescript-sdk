import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RetrievalResultConfluenceLocation = {
  /** The Confluence host URL for the data source location. */
  url?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retrievalResultConfluenceLocationSchema: Schema<RetrievalResultConfluenceLocation> =
  s.object<RetrievalResultConfluenceLocation>(
    {
      url: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
