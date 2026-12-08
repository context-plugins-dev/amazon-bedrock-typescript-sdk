import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RetrievalResultWebLocation = {
  /** The web URL/URLs for the data source location. */
  url?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retrievalResultWebLocationSchema: Schema<RetrievalResultWebLocation> =
  s.object<RetrievalResultWebLocation>(
    {
      url: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
