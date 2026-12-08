import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentRuntimeImageSourceSchema,
  type BedrockAgentRuntimeImageSource,
} from "./bedrock-agent-runtime-image-source.js";
import { formatImageBlockSchema, type FormatImageBlock } from "./format-image-block.js";

export type BedrockAgentRuntimeImageBlock = {
  /** The format of the image. */
  format: FormatImageBlock;
  /** Exactly one member is set. */
  source: BedrockAgentRuntimeImageSource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRuntimeImageBlockSchema: Schema<BedrockAgentRuntimeImageBlock> =
  s.object<BedrockAgentRuntimeImageBlock>(
    {
      format: formatImageBlockSchema,
      source: bedrockAgentRuntimeImageSourceSchema,
    },
    { additionalProperties: s.json() },
  );
