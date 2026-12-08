import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageBlockStartSchema, type ImageBlockStart } from "./image-block-start.js";
import { toolResultBlockStartSchema, type ToolResultBlockStart } from "./tool-result-block-start.js";
import { toolUseBlockStartSchema, type ToolUseBlockStart } from "./tool-use-block-start.js";

/** Exactly one member is set. */
export type ContentBlockStart = {
  toolUse?: ToolUseBlockStart;
  toolResult?: ToolResultBlockStart;
  image?: ImageBlockStart;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contentBlockStartSchema: Schema<ContentBlockStart> = s.object<ContentBlockStart>(
  {
    toolUse: s.optional(s.lazy(() => toolUseBlockStartSchema)),
    toolResult: s.optional(s.lazy(() => toolResultBlockStartSchema)),
    image: s.optional(s.lazy(() => imageBlockStartSchema)),
  },
  { additionalProperties: s.json() },
);
