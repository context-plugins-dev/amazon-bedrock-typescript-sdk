import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type BedrockAgentcoreControlContent = {
  /**
   * The raw text content containing natural language descriptions of desired policy behavior. This
   * text is processed by AI to generate corresponding Dogwood policy statements that match the
   * described intent.
   */
  rawText?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentcoreControlContentSchema: Schema<BedrockAgentcoreControlContent> =
  s.object<BedrockAgentcoreControlContent>(
    {
      rawText: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
