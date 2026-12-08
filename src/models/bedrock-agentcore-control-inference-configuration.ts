import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BedrockAgentcoreControlInferenceConfiguration = {
  /** The maximum number of tokens to generate in the model response during evaluation. */
  maxTokens?: number;
  /**
   * The temperature value that controls randomness in the model's responses. Lower values produce
   * more deterministic outputs.
   */
  temperature?: number;
  /**
   * The top-p sampling parameter that controls the diversity of the model's responses by limiting
   * the cumulative probability of token choices.
   */
  topP?: number;
  /** The list of sequences that will cause the model to stop generating tokens when encountered. */
  stopSequences?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentcoreControlInferenceConfigurationSchema: Schema<BedrockAgentcoreControlInferenceConfiguration> =
  s.object<BedrockAgentcoreControlInferenceConfiguration>(
    {
      maxTokens: s.optional(s.int()),
      temperature: s.optional(s.float64()),
      topP: s.optional(s.float64()),
      stopSequences: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
