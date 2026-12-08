import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  episodicReflectionOverrideSchema,
  type EpisodicReflectionOverride,
} from "./episodic-reflection-override.js";

/** Exactly one member is set. */
export type CustomReflectionConfiguration = {
  episodicReflectionOverride?: EpisodicReflectionOverride;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customReflectionConfigurationSchema: Schema<CustomReflectionConfiguration> =
  s.object<CustomReflectionConfiguration>(
    {
      episodicReflectionOverride: s.optional(s.lazy(() => episodicReflectionOverrideSchema)),
    },
    { additionalProperties: s.json() },
  );
