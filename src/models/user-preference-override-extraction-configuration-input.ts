import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UserPreferenceOverrideExtractionConfigurationInput = {
  /** The text to append to the prompt for user preference extraction. */
  appendToPrompt: string;
  /** The model ID to use for user preference extraction. */
  modelId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userPreferenceOverrideExtractionConfigurationInputSchema: Schema<UserPreferenceOverrideExtractionConfigurationInput> =
  s.object<UserPreferenceOverrideExtractionConfigurationInput>(
    {
      appendToPrompt: s.string(),
      modelId: s.string(),
    },
    { additionalProperties: s.json() },
  );
