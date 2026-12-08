import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Knowledge base can split your source data into chunks. A chunk refers to an excerpt from a data
 * source that is returned when the knowledge base that it belongs to is queried. You have the
 * following options for chunking your data. If you opt for NONE, then you may want to pre-process
 * your files by splitting them up such that each file corresponds to a chunk. FIXED_SIZE – Amazon
 * Bedrock splits your source data into chunks of the approximate size that you set in the
 * fixedSizeChunkingConfiguration. HIERARCHICAL – Split documents into layers of chunks where the
 * first layer contains large chunks, an
 */
export const ChunkingStrategy = {
  FixedSize: "FIXED_SIZE",
  None: "NONE",
  Hierarchical: "HIERARCHICAL",
  Semantic: "SEMANTIC",
} as const;
export type ChunkingStrategy = (typeof ChunkingStrategy)[keyof typeof ChunkingStrategy] | (string & {});

export const chunkingStrategySchema: EnumSchema<ChunkingStrategy> =
  s.enumOf<ChunkingStrategy>(ChunkingStrategy);
