import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentRuntimeImageBlockSchema,
  type BedrockAgentRuntimeImageBlock,
} from "./bedrock-agent-runtime-image-block.js";

/** Exactly one member is set. */
export type BedrockSessionContentBlock = {
  /** The text in the invocation step. */
  text?: string;
  image?: BedrockAgentRuntimeImageBlock;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockSessionContentBlockSchema: Schema<BedrockSessionContentBlock> =
  s.object<BedrockSessionContentBlock>(
    {
      text: s.optional(s.string()),
      image: s.optional(s.lazy(() => bedrockAgentRuntimeImageBlockSchema)),
    },
    { additionalProperties: s.json() },
  );
