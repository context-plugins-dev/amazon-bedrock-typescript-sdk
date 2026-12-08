import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SemanticOverrideExtractionConfigurationInput = {
  /** The text to append to the prompt for semantic extraction. */
  appendToPrompt: string;
  /** The model ID to use for semantic extraction. */
  modelId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const semanticOverrideExtractionConfigurationInputSchema: Schema<SemanticOverrideExtractionConfigurationInput> =
  s.object<SemanticOverrideExtractionConfigurationInput>(
    {
      appendToPrompt: s.string(),
      modelId: s.string(),
    },
    { additionalProperties: s.json() },
  );
