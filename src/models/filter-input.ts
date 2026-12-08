import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { branchFilterSchema, type BranchFilter } from "./branch-filter.js";
import {
  eventMetadataFilterExpressionSchema,
  type EventMetadataFilterExpression,
} from "./event-metadata-filter-expression.js";

export type FilterInput = {
  branch?: BranchFilter;
  /** Event metadata filter criteria to apply when retrieving events. */
  eventMetadata?: EventMetadataFilterExpression[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterInputSchema: Schema<FilterInput> = s.object<FilterInput>(
  {
    branch: s.optional(s.lazy(() => branchFilterSchema)),
    eventMetadata: s.optional(s.array(s.lazy(() => eventMetadataFilterExpressionSchema))),
  },
  { additionalProperties: s.json() },
);
