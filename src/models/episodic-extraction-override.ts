import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EpisodicExtractionOverride = {
  /** The text appended to the prompt for the extraction step of the episodic memory strategy. */
  appendToPrompt: string;
  /** The model ID used for the extraction step of the episodic memory strategy. */
  modelId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const episodicExtractionOverrideSchema: Schema<EpisodicExtractionOverride> =
  s.object<EpisodicExtractionOverride>(
    {
      appendToPrompt: s.string(),
      modelId: s.string(),
    },
    { additionalProperties: s.json() },
  );
