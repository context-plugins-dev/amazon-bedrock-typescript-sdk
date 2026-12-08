import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { retrievalFilterSchema, type RetrievalFilter } from "./retrieval-filter.js";

export type RetrievalOverrides = {
  /** Exactly one member is set. */
  filter?: RetrievalFilter;
  /** The maximum number of results to return. */
  maxNumberOfResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retrievalOverridesSchema: Schema<RetrievalOverrides> = s.object<RetrievalOverrides>(
  {
    filter: s.optional(s.lazy(() => retrievalFilterSchema)),
    maxNumberOfResults: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
