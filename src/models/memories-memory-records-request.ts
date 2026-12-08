import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  memoryMetadataFilterExpressionSchema,
  type MemoryMetadataFilterExpression,
} from "./memory-metadata-filter-expression.js";

export type MemoriesMemoryRecordsRequest = {
  /**
   * The exact namespace to filter memory records by. Returns all memory records that matches the
   * provided namespace. Either namespace or namespacePath is required.
   */
  namespace?: string;
  /**
   * Use namespacePath for hierarchical retrievals. Return all memory records where namespace falls
   * under the same parent hierarchy. Either namespace or namespacePath is required.
   */
  namespacePath?: string;
  /**
   * The memory strategy identifier to filter memory records by. If specified, only memory records
   * with this strategy ID are returned.
   */
  memoryStrategyId?: string;
  /** The maximum number of results to return in a single call. The default value is 20. */
  maxResults?: number;
  /**
   * The token for the next set of results. Use the value returned in the previous response in the
   * next request to retrieve the next set of results.
   */
  nextToken?: string;
  /** A list of metadata filter expressions to scope the returned memory records. */
  metadataFilters?: MemoryMetadataFilterExpression[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memoriesMemoryRecordsRequestSchema: Schema<MemoriesMemoryRecordsRequest> =
  s.object<MemoriesMemoryRecordsRequest>(
    {
      namespace: s.optional(s.string()),
      namespacePath: s.optional(s.string()),
      memoryStrategyId: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      metadataFilters: s.optional(s.array(s.lazy(() => memoryMetadataFilterExpressionSchema))),
    },
    { additionalProperties: s.json() },
  );
