import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BedrockAgentRuntimePromptTemplate = {
  /**
   * The template for the prompt that's sent to the model for response generation. You can include
   * prompt placeholders, which become replaced before the prompt is sent to the model to provide
   * instructions and context to the model. In addition, you can include XML tags to delineate
   * meaningful sections of the prompt template. For more information, see the following resources:
   * Knowledge base prompt templates Use XML tags with Anthropic Claude models
   */
  textPromptTemplate?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRuntimePromptTemplateSchema: Schema<BedrockAgentRuntimePromptTemplate> =
  s.object<BedrockAgentRuntimePromptTemplate>(
    {
      textPromptTemplate: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
