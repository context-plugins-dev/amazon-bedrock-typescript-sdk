import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  managedSearchRerankingConfigurationSchema,
  type ManagedSearchRerankingConfiguration,
} from "./managed-search-reranking-configuration.js";
import {
  rerankingModelTypeManagedSearchConfigurationSchema,
  type RerankingModelTypeManagedSearchConfiguration,
} from "./reranking-model-type-managed-search-configuration.js";
import { retrievalFilterSchema, type RetrievalFilter } from "./retrieval-filter.js";

export type ManagedSearchConfigurationAmazonBedrockOperationsApi = {
  /** The number of results to retrieve. */
  numberOfResults?: number;
  /** Exactly one member is set. */
  filter?: RetrievalFilter;
  /**
   * The type of reranking model to use when reranking results retrieved from the managed search.
   * Use CUSTOM to specify a model, MANAGED to use the service default, or NONE to disable
   * reranking.
   */
  rerankingModelType?: RerankingModelTypeManagedSearchConfiguration;
  rerankingConfiguration?: ManagedSearchRerankingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedSearchConfigurationAmazonBedrockOperationsApiSchema: Schema<ManagedSearchConfigurationAmazonBedrockOperationsApi> =
  s.object<ManagedSearchConfigurationAmazonBedrockOperationsApi>(
    {
      numberOfResults: s.optional(s.int()),
      filter: s.optional(s.lazy(() => retrievalFilterSchema)),
      rerankingModelType: s.optional(s.lazy(() => rerankingModelTypeManagedSearchConfigurationSchema)),
      rerankingConfiguration: s.optional(s.lazy(() => managedSearchRerankingConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
