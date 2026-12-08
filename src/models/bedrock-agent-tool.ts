import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentCachePointBlockSchema,
  type BedrockAgentCachePointBlock,
} from "./bedrock-agent-cache-point-block.js";
import {
  bedrockAgentToolSpecificationSchema,
  type BedrockAgentToolSpecification,
} from "./bedrock-agent-tool-specification.js";

/** Exactly one member is set. */
export type BedrockAgentTool = {
  toolSpec?: BedrockAgentToolSpecification;
  cachePoint?: BedrockAgentCachePointBlock;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentToolSchema: Schema<BedrockAgentTool> = s.object<BedrockAgentTool>(
  {
    toolSpec: s.optional(s.lazy(() => bedrockAgentToolSpecificationSchema)),
    cachePoint: s.optional(s.lazy(() => bedrockAgentCachePointBlockSchema)),
  },
  { additionalProperties: s.json() },
);
