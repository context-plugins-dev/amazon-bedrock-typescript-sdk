import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customReflectionConfigurationSchema,
  type CustomReflectionConfiguration,
} from "./custom-reflection-configuration.js";
import {
  episodicReflectionConfigurationSchema,
  type EpisodicReflectionConfiguration,
} from "./episodic-reflection-configuration.js";

/** Exactly one member is set. */
export type ReflectionConfiguration = {
  /** Exactly one member is set. */
  customReflectionConfiguration?: CustomReflectionConfiguration;
  episodicReflectionConfiguration?: EpisodicReflectionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reflectionConfigurationSchema: Schema<ReflectionConfiguration> =
  s.object<ReflectionConfiguration>(
    {
      customReflectionConfiguration: s.optional(s.lazy(() => customReflectionConfigurationSchema)),
      episodicReflectionConfiguration: s.optional(s.lazy(() => episodicReflectionConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
