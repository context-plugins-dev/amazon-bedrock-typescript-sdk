import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type BedrockAgentRuntimeContentBlock = {
  /** The block's text. */
  text?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRuntimeContentBlockSchema: Schema<BedrockAgentRuntimeContentBlock> =
  s.object<BedrockAgentRuntimeContentBlock>(
    {
      text: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
