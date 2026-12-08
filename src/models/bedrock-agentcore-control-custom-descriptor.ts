import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BedrockAgentcoreControlCustomDescriptor = {
  /**
   * The custom descriptor content as a valid JSON document. You can define any custom schema that
   * describes your resource.
   */
  inlineContent?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentcoreControlCustomDescriptorSchema: Schema<BedrockAgentcoreControlCustomDescriptor> =
  s.object<BedrockAgentcoreControlCustomDescriptor>(
    {
      inlineContent: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
