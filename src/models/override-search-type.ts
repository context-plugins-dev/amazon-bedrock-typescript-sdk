import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * By default, Amazon Bedrock decides a search strategy for you. If you're using an Amazon
 * OpenSearch Serverless vector store that contains a filterable text field, you can specify whether
 * to query the knowledge base with a HYBRID search using both vector embeddings and raw text, or
 * SEMANTIC search using only vector embeddings. For other vector store configurations, only
 * SEMANTIC search is available. For more information, see Test a knowledge base.
 */
export const OverrideSearchType = {
  Hybrid: "HYBRID",
  Semantic: "SEMANTIC",
} as const;
export type OverrideSearchType = (typeof OverrideSearchType)[keyof typeof OverrideSearchType] | (string & {});

export const overrideSearchTypeSchema: EnumSchema<OverrideSearchType> =
  s.enumOf<OverrideSearchType>(OverrideSearchType);
