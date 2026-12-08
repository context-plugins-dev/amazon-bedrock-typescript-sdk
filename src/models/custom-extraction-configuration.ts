import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  episodicExtractionOverrideSchema,
  type EpisodicExtractionOverride,
} from "./episodic-extraction-override.js";
import {
  semanticExtractionOverrideSchema,
  type SemanticExtractionOverride,
} from "./semantic-extraction-override.js";
import {
  userPreferenceExtractionOverrideSchema,
  type UserPreferenceExtractionOverride,
} from "./user-preference-extraction-override.js";

/** Exactly one member is set. */
export type CustomExtractionConfiguration = {
  semanticExtractionOverride?: SemanticExtractionOverride;
  userPreferenceExtractionOverride?: UserPreferenceExtractionOverride;
  episodicExtractionOverride?: EpisodicExtractionOverride;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customExtractionConfigurationSchema: Schema<CustomExtractionConfiguration> =
  s.object<CustomExtractionConfiguration>(
    {
      semanticExtractionOverride: s.optional(s.lazy(() => semanticExtractionOverrideSchema)),
      userPreferenceExtractionOverride: s.optional(s.lazy(() => userPreferenceExtractionOverrideSchema)),
      episodicExtractionOverride: s.optional(s.lazy(() => episodicExtractionOverrideSchema)),
    },
    { additionalProperties: s.json() },
  );
