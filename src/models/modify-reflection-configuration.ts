import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customReflectionConfigurationInputSchema,
  type CustomReflectionConfigurationInput,
} from "./custom-reflection-configuration-input.js";
import {
  episodicReflectionConfigurationInputSchema,
  type EpisodicReflectionConfigurationInput,
} from "./episodic-reflection-configuration-input.js";

/** Exactly one member is set. */
export type ModifyReflectionConfiguration = {
  episodicReflectionConfiguration?: EpisodicReflectionConfigurationInput;
  /** Exactly one member is set. */
  customReflectionConfiguration?: CustomReflectionConfigurationInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyReflectionConfigurationSchema: Schema<ModifyReflectionConfiguration> =
  s.object<ModifyReflectionConfiguration>(
    {
      episodicReflectionConfiguration: s.optional(s.lazy(() => episodicReflectionConfigurationInputSchema)),
      customReflectionConfiguration: s.optional(s.lazy(() => customReflectionConfigurationInputSchema)),
    },
    { additionalProperties: s.json() },
  );
