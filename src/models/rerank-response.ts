import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rerankResultSchema, type RerankResult } from "./rerank-result.js";

export type RerankResponse = {
  /** An array of objects, each of which contains information about the results of reranking. */
  results: RerankResult[];
  /**
   * If the total number of results is greater than can fit in the response, use this token in the
   * nextToken field when making another request to return the next batch of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rerankResponseSchema: Schema<RerankResponse> = s.object<RerankResponse>(
  {
    results: s.array(s.lazy(() => rerankResultSchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
