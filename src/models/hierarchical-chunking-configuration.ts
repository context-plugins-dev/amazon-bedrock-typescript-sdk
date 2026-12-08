import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  hierarchicalChunkingLevelConfigurationSchema,
  type HierarchicalChunkingLevelConfiguration,
} from "./hierarchical-chunking-level-configuration.js";

export type HierarchicalChunkingConfiguration = {
  /** Token settings for each layer. */
  levelConfigurations: HierarchicalChunkingLevelConfiguration[];
  /** The number of tokens to repeat across chunks in the same layer. */
  overlapTokens: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hierarchicalChunkingConfigurationSchema: Schema<HierarchicalChunkingConfiguration> =
  s.object<HierarchicalChunkingConfiguration>(
    {
      levelConfigurations: s.array(s.lazy(() => hierarchicalChunkingLevelConfigurationSchema)),
      overlapTokens: s.int(),
    },
    { additionalProperties: s.json() },
  );
