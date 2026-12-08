import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FixedSizeChunkingConfiguration = {
  /** The maximum number of tokens to include in a chunk. */
  maxTokens: number;
  /** The percentage of overlap between adjacent chunks of a data source. */
  overlapPercentage: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fixedSizeChunkingConfigurationSchema: Schema<FixedSizeChunkingConfiguration> =
  s.object<FixedSizeChunkingConfiguration>(
    {
      maxTokens: s.int(),
      overlapPercentage: s.int(),
    },
    { additionalProperties: s.json() },
  );
