import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RetrievalResultSharePointLocation = {
  /** The SharePoint site URL for the data source location. */
  url?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retrievalResultSharePointLocationSchema: Schema<RetrievalResultSharePointLocation> =
  s.object<RetrievalResultSharePointLocation>(
    {
      url: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
