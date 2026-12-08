import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BedrockAgentCachePointBlock = {
  /** Indicates that the CachePointBlock is of the default type @default "default" */
  type?: "default";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentCachePointBlockSchema: Schema<BedrockAgentCachePointBlock> =
  s.object<BedrockAgentCachePointBlock>(
    {
      type: s.defaulted(s.literal("default"), "default"),
    },
    { additionalProperties: s.json() },
  );
