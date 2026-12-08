import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceContentSchema, type ResourceContent } from "./resource-content.js";
import {
  typeBedrockAgentcoreContentBlockSchema,
  type TypeBedrockAgentcoreContentBlock,
} from "./type-bedrock-agentcore-content-block.js";

export type BedrockAgentcoreContentBlock = {
  /** The type of content in the block. */
  type: TypeBedrockAgentcoreContentBlock;
  /** The text content of the block. */
  text?: string;
  /** The binary data content of the block. */
  data?: string;
  /** The MIME type of the content. */
  mimeType?: string;
  /** The URI of the content. */
  uri?: string;
  /** The name of the content block. */
  name?: string;
  /** The description of the content block. */
  description?: string;
  /** The size of the content in bytes. */
  size?: number;
  resource?: ResourceContent;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentcoreContentBlockSchema: Schema<BedrockAgentcoreContentBlock> =
  s.object<BedrockAgentcoreContentBlock>(
    {
      type: typeBedrockAgentcoreContentBlockSchema,
      text: s.optional(s.string()),
      data: s.optional(s.string()),
      mimeType: s.optional(s.string()),
      uri: s.optional(s.string()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      size: s.optional(s.int()),
      resource: s.optional(s.lazy(() => resourceContentSchema)),
    },
    { additionalProperties: s.json() },
  );
