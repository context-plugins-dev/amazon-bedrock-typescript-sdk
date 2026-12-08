import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PromptModelInferenceConfiguration = {
  /**
   * Controls the randomness of the response. Choose a lower value for more predictable outputs and
   * a higher value for more surprising outputs.
   */
  temperature?: number;
  /** The percentage of most-likely candidates that the model considers for the next token. */
  topP?: number;
  /** The maximum number of tokens to return in the response. */
  maxTokens?: number;
  /** A list of strings that define sequences after which the model will stop generating. */
  stopSequences?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const promptModelInferenceConfigurationSchema: Schema<PromptModelInferenceConfiguration> =
  s.object<PromptModelInferenceConfiguration>(
    {
      temperature: s.optional(s.float64()),
      topP: s.optional(s.float64()),
      maxTokens: s.optional(s.int()),
      stopSequences: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
