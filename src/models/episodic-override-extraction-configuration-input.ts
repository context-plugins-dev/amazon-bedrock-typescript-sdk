import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EpisodicOverrideExtractionConfigurationInput = {
  /** The text to append to the prompt for the extraction step of the episodic memory strategy. */
  appendToPrompt: string;
  /** The model ID to use for the extraction step of the episodic memory strategy. */
  modelId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const episodicOverrideExtractionConfigurationInputSchema: Schema<EpisodicOverrideExtractionConfigurationInput> =
  s.object<EpisodicOverrideExtractionConfigurationInput>(
    {
      appendToPrompt: s.string(),
      modelId: s.string(),
    },
    { additionalProperties: s.json() },
  );
