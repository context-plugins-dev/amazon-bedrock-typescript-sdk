import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  episodicOverrideReflectionConfigurationInputSchema,
  type EpisodicOverrideReflectionConfigurationInput,
} from "./episodic-override-reflection-configuration-input.js";

/** Exactly one member is set. */
export type CustomReflectionConfigurationInput = {
  episodicReflectionOverride?: EpisodicOverrideReflectionConfigurationInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customReflectionConfigurationInputSchema: Schema<CustomReflectionConfigurationInput> =
  s.object<CustomReflectionConfigurationInput>(
    {
      episodicReflectionOverride: s.optional(
        s.lazy(() => episodicOverrideReflectionConfigurationInputSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
