import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of content in the block. */
export const TypeBedrockAgentcoreContentBlock = {
  Text: "text",
  Image: "image",
  Resource: "resource",
  ResourceLink: "resource_link",
} as const;
export type TypeBedrockAgentcoreContentBlock =
  | (typeof TypeBedrockAgentcoreContentBlock)[keyof typeof TypeBedrockAgentcoreContentBlock]
  | (string & {});

export const typeBedrockAgentcoreContentBlockSchema: EnumSchema<TypeBedrockAgentcoreContentBlock> =
  s.enumOf<TypeBedrockAgentcoreContentBlock>(TypeBedrockAgentcoreContentBlock);
