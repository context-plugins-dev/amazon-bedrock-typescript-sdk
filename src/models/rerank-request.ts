import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rerankQuerySchema, type RerankQuery } from "./rerank-query.js";
import { rerankSourceSchema, type RerankSource } from "./rerank-source.js";
import { rerankingConfigurationSchema, type RerankingConfiguration } from "./reranking-configuration.js";

export type RerankRequest = {
  /**
   * An array of objects, each of which contains information about a query to submit to the reranker
   * model.
   */
  queries: RerankQuery[];
  /** An array of objects, each of which contains information about the sources to rerank. */
  sources: RerankSource[];
  rerankingConfiguration: RerankingConfiguration;
  /**
   * If the total number of results was greater than could fit in a response, a token is returned in
   * the nextToken field. You can enter that token in this field to return the next batch of
   * results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rerankRequestSchema: Schema<RerankRequest> = s.object<RerankRequest>(
  {
    queries: s.array(s.lazy(() => rerankQuerySchema)),
    sources: s.array(s.lazy(() => rerankSourceSchema)),
    rerankingConfiguration: rerankingConfigurationSchema,
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
