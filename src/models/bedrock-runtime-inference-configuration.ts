import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BedrockRuntimeInferenceConfiguration = {
  /**
   * The maximum number of tokens to allow in the generated response. The default value is the
   * maximum allowed value for the model that you are using. For more information, see Inference
   * parameters for foundation models.
   */
  maxTokens?: number;
  /**
   * The likelihood of the model selecting higher-probability options while generating a response. A
   * lower value makes the model more likely to choose higher-probability options, while a higher
   * value makes the model more likely to choose lower-probability options. The default value is the
   * default value for the model that you are using. For more information, see Inference parameters
   * for foundation models.
   */
  temperature?: number;
  /**
   * The percentage of most-likely candidates that the model considers for the next token. For
   * example, if you choose a value of 0.8 for topP, the model selects from the top 80% of the
   * probability distribution of tokens that could be next in the sequence. The default value is the
   * default value for the model that you are using. For more information, see Inference parameters
   * for foundation models.
   */
  topP?: number;
  /**
   * A list of stop sequences. A stop sequence is a sequence of characters that causes the model to
   * stop generating the response.
   */
  stopSequences?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockRuntimeInferenceConfigurationSchema: Schema<BedrockRuntimeInferenceConfiguration> =
  s.object<BedrockRuntimeInferenceConfiguration>(
    {
      maxTokens: s.optional(s.int()),
      temperature: s.optional(s.float64()),
      topP: s.optional(s.float64()),
      stopSequences: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
