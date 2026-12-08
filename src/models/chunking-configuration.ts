import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { chunkingStrategySchema, type ChunkingStrategy } from "./chunking-strategy.js";
import {
  fixedSizeChunkingConfigurationSchema,
  type FixedSizeChunkingConfiguration,
} from "./fixed-size-chunking-configuration.js";
import {
  hierarchicalChunkingConfigurationSchema,
  type HierarchicalChunkingConfiguration,
} from "./hierarchical-chunking-configuration.js";
import {
  semanticChunkingConfigurationSchema,
  type SemanticChunkingConfiguration,
} from "./semantic-chunking-configuration.js";

export type ChunkingConfiguration = {
  /**
   * Knowledge base can split your source data into chunks. A chunk refers to an excerpt from a data
   * source that is returned when the knowledge base that it belongs to is queried. You have the
   * following options for chunking your data. If you opt for NONE, then you may want to pre-process
   * your files by splitting them up such that each file corresponds to a chunk. FIXED_SIZE – Amazon
   * Bedrock splits your source data into chunks of the approximate size that you set in the
   * fixedSizeChunkingConfiguration. HIERARCHICAL – Split documents into layers of chunks where the
   * first layer contains large chunks, an
   */
  chunkingStrategy: ChunkingStrategy;
  fixedSizeChunkingConfiguration?: FixedSizeChunkingConfiguration;
  hierarchicalChunkingConfiguration?: HierarchicalChunkingConfiguration;
  semanticChunkingConfiguration?: SemanticChunkingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const chunkingConfigurationSchema: Schema<ChunkingConfiguration> = s.object<ChunkingConfiguration>(
  {
    chunkingStrategy: chunkingStrategySchema,
    fixedSizeChunkingConfiguration: s.optional(s.lazy(() => fixedSizeChunkingConfigurationSchema)),
    hierarchicalChunkingConfiguration: s.optional(s.lazy(() => hierarchicalChunkingConfigurationSchema)),
    semanticChunkingConfiguration: s.optional(s.lazy(() => semanticChunkingConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
