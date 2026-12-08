import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  episodicOverrideExtractionConfigurationInputSchema,
  type EpisodicOverrideExtractionConfigurationInput,
} from "./episodic-override-extraction-configuration-input.js";
import {
  semanticOverrideExtractionConfigurationInputSchema,
  type SemanticOverrideExtractionConfigurationInput,
} from "./semantic-override-extraction-configuration-input.js";
import {
  userPreferenceOverrideExtractionConfigurationInputSchema,
  type UserPreferenceOverrideExtractionConfigurationInput,
} from "./user-preference-override-extraction-configuration-input.js";

/** Exactly one member is set. */
export type CustomExtractionConfigurationInput = {
  semanticExtractionOverride?: SemanticOverrideExtractionConfigurationInput;
  userPreferenceExtractionOverride?: UserPreferenceOverrideExtractionConfigurationInput;
  episodicExtractionOverride?: EpisodicOverrideExtractionConfigurationInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customExtractionConfigurationInputSchema: Schema<CustomExtractionConfigurationInput> =
  s.object<CustomExtractionConfigurationInput>(
    {
      semanticExtractionOverride: s.optional(
        s.lazy(() => semanticOverrideExtractionConfigurationInputSchema),
      ),
      userPreferenceExtractionOverride: s.optional(
        s.lazy(() => userPreferenceOverrideExtractionConfigurationInputSchema),
      ),
      episodicExtractionOverride: s.optional(
        s.lazy(() => episodicOverrideExtractionConfigurationInputSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
