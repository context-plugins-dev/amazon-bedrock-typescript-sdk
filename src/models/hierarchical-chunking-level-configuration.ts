import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HierarchicalChunkingLevelConfiguration = {
  /** The maximum number of tokens that a chunk can contain in this layer. */
  maxTokens: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hierarchicalChunkingLevelConfigurationSchema: Schema<HierarchicalChunkingLevelConfiguration> =
  s.object<HierarchicalChunkingLevelConfiguration>(
    {
      maxTokens: s.int(),
    },
    { additionalProperties: s.json() },
  );
