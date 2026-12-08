import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BedrockAgentRuntimeInferenceConfiguration = {
  /**
   * The likelihood of the model selecting higher-probability options while generating a response. A
   * lower value makes the model more likely to choose higher-probability options, while a higher
   * value makes the model more likely to choose lower-probability options.
   */
  temperature?: number;
  /**
   * While generating a response, the model determines the probability of the following token at
   * each point of generation. The value that you set for Top P determines the number of most-likely
   * candidates from which the model chooses the next token in the sequence. For example, if you set
   * topP to 0.8, the model only selects the next token from the top 80% of the probability
   * distribution of next tokens.
   */
  topP?: number;
  /**
   * While generating a response, the model determines the probability of the following token at
   * each point of generation. The value that you set for topK is the number of most-likely
   * candidates from which the model chooses the next token in the sequence. For example, if you set
   * topK to 50, the model selects the next token from among the top 50 most likely choices.
   */
  topK?: number;
  /** The maximum number of tokens allowed in the generated response. */
  maximumLength?: number;
  /**
   * A list of stop sequences. A stop sequence is a sequence of characters that causes the model to
   * stop generating the response.
   */
  stopSequences?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRuntimeInferenceConfigurationSchema: Schema<BedrockAgentRuntimeInferenceConfiguration> =
  s.object<BedrockAgentRuntimeInferenceConfiguration>(
    {
      temperature: s.optional(s.float64()),
      topP: s.optional(s.float64()),
      topK: s.optional(s.int()),
      maximumLength: s.optional(s.int()),
      stopSequences: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
