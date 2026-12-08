import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentCachePointBlockSchema,
  type BedrockAgentCachePointBlock,
} from "./bedrock-agent-cache-point-block.js";

/** Exactly one member is set. */
export type BedrockAgentSystemContentBlock = {
  /** The text in the system prompt. */
  text?: string;
  cachePoint?: BedrockAgentCachePointBlock;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentSystemContentBlockSchema: Schema<BedrockAgentSystemContentBlock> =
  s.object<BedrockAgentSystemContentBlock>(
    {
      text: s.optional(s.string()),
      cachePoint: s.optional(s.lazy(() => bedrockAgentCachePointBlockSchema)),
    },
    { additionalProperties: s.json() },
  );
