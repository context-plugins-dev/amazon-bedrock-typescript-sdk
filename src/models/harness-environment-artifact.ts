import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { containerConfigurationSchema, type ContainerConfiguration } from "./container-configuration.js";

/** Exactly one member is set. */
export type HarnessEnvironmentArtifact = {
  containerConfiguration?: ContainerConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessEnvironmentArtifactSchema: Schema<HarnessEnvironmentArtifact> =
  s.object<HarnessEnvironmentArtifact>(
    {
      containerConfiguration: s.optional(s.lazy(() => containerConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
