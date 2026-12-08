import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SemanticChunkingConfiguration = {
  /** The maximum number of tokens that a chunk can contain. */
  maxTokens: number;
  /** The buffer size. */
  bufferSize: number;
  /** The dissimilarity threshold for splitting chunks. */
  breakpointPercentileThreshold: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const semanticChunkingConfigurationSchema: Schema<SemanticChunkingConfiguration> =
  s.object<SemanticChunkingConfiguration>(
    {
      maxTokens: s.int(),
      bufferSize: s.int(),
      breakpointPercentileThreshold: s.int(),
    },
    { additionalProperties: s.json() },
  );
