import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reasoningConfigurationSchema, type ReasoningConfiguration } from "./reasoning-configuration.js";

export type OpenResponsesEvaluatorModelConfig = {
  /** The identifier of the model to use for evaluation. */
  modelId: string;
  /**
   * The maximum number of tokens to generate in the model response, including visible output and
   * reasoning tokens.
   */
  maxOutputTokens?: number;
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
  reasoning?: ReasoningConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const openResponsesEvaluatorModelConfigSchema: Schema<OpenResponsesEvaluatorModelConfig> =
  s.object<OpenResponsesEvaluatorModelConfig>(
    {
      modelId: s.string(),
      maxOutputTokens: s.optional(s.int()),
      temperature: s.optional(s.float64()),
      topP: s.optional(s.float64()),
      reasoning: s.optional(s.lazy(() => reasoningConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
