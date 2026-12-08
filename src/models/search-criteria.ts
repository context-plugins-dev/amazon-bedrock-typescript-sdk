import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  memoryMetadataFilterExpressionAmazonBedrockOperationsApiSchema,
  type MemoryMetadataFilterExpressionAmazonBedrockOperationsApi,
} from "./memory-metadata-filter-expression-amazon-bedrock-operations-api.js";

export type SearchCriteria = {
  /** The search query to use for finding relevant memory records. */
  searchQuery: string;
  /** The memory strategy identifier to filter memory records by. */
  memoryStrategyId?: string;
  /**
   * The maximum number of top-scoring memory records to return. This value is used for semantic
   * search ranking.
   */
  topK?: number;
  /** Filters to apply to metadata associated with a memory. */
  metadataFilters?: MemoryMetadataFilterExpressionAmazonBedrockOperationsApi[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchCriteriaSchema: Schema<SearchCriteria> = s.object<SearchCriteria>(
  {
    searchQuery: s.string(),
    memoryStrategyId: s.optional(s.string()),
    topK: s.optional(s.int()),
    metadataFilters: s.optional(
      s.array(s.lazy(() => memoryMetadataFilterExpressionAmazonBedrockOperationsApiSchema)),
    ),
  },
  { additionalProperties: s.json() },
);
