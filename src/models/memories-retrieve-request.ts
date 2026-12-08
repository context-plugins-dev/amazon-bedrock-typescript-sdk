import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { searchCriteriaSchema, type SearchCriteria } from "./search-criteria.js";

export type MemoriesRetrieveRequest = {
  /**
   * The exact namespace to filter memory records by. Searches for memory records that matches the
   * provided namespace value. Either namespace or namespacePath is required.
   */
  namespace?: string;
  /**
   * Use namespacePath for hierarchical retrievals. Return all memory records where namespace falls
   * under the same parent hierarchy. Either namespace or namespacePath is required.
   */
  namespacePath?: string;
  searchCriteria: SearchCriteria;
  /**
   * The token for the next set of results. Use the value returned in the previous response in the
   * next request to retrieve the next set of results.
   */
  nextToken?: string;
  /** The maximum number of results to return in a single call. The default value is 20. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memoriesRetrieveRequestSchema: Schema<MemoriesRetrieveRequest> =
  s.object<MemoriesRetrieveRequest>(
    {
      namespace: s.optional(s.string()),
      namespacePath: s.optional(s.string()),
      searchCriteria: searchCriteriaSchema,
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
