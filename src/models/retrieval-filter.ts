import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterAttributeSchema, type FilterAttribute } from "./filter-attribute.js";

/** Exactly one member is set. */
export type RetrievalFilter = {
  equals?: FilterAttribute;
  notEquals?: FilterAttribute;
  greaterThan?: FilterAttribute;
  greaterThanOrEquals?: FilterAttribute;
  lessThan?: FilterAttribute;
  lessThanOrEquals?: FilterAttribute;
  in?: FilterAttribute;
  notIn?: FilterAttribute;
  startsWith?: FilterAttribute;
  listContains?: FilterAttribute;
  stringContains?: FilterAttribute;
  /**
   * Knowledge base data sources are returned if their metadata attributes fulfill all the filter
   * conditions inside this list.
   */
  andAll?: RetrievalFilter[];
  /**
   * Knowledge base data sources are returned if their metadata attributes fulfill at least one of
   * the filter conditions inside this list.
   */
  orAll?: RetrievalFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retrievalFilterSchema: Schema<RetrievalFilter> = s.object<RetrievalFilter>(
  {
    equals: s.optional(s.lazy(() => filterAttributeSchema)),
    notEquals: s.optional(s.lazy(() => filterAttributeSchema)),
    greaterThan: s.optional(s.lazy(() => filterAttributeSchema)),
    greaterThanOrEquals: s.optional(s.lazy(() => filterAttributeSchema)),
    lessThan: s.optional(s.lazy(() => filterAttributeSchema)),
    lessThanOrEquals: s.optional(s.lazy(() => filterAttributeSchema)),
    in: s.optional(s.lazy(() => filterAttributeSchema)),
    notIn: s.optional(s.lazy(() => filterAttributeSchema)),
    startsWith: s.optional(s.lazy(() => filterAttributeSchema)),
    listContains: s.optional(s.lazy(() => filterAttributeSchema)),
    stringContains: s.optional(s.lazy(() => filterAttributeSchema)),
    andAll: s.optional(s.array(s.lazy(() => retrievalFilterSchema))),
    orAll: s.optional(s.array(s.lazy(() => retrievalFilterSchema))),
  },
  { additionalProperties: s.json() },
);
