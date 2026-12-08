import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentCachePointBlockSchema,
  type BedrockAgentCachePointBlock,
} from "./bedrock-agent-cache-point-block.js";

/** Exactly one member is set. */
export type BedrockAgentContentBlock = {
  /** The text in the message. */
  text?: string;
  cachePoint?: BedrockAgentCachePointBlock;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentContentBlockSchema: Schema<BedrockAgentContentBlock> =
  s.object<BedrockAgentContentBlock>(
    {
      text: s.optional(s.string()),
      cachePoint: s.optional(s.lazy(() => bedrockAgentCachePointBlockSchema)),
    },
    { additionalProperties: s.json() },
  );
