import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  harnessEnvironmentArtifactSchema,
  type HarnessEnvironmentArtifact,
} from "./harness-environment-artifact.js";

export type UpdatedHarnessEnvironmentArtifact = {
  /** Exactly one member is set. */
  optionalValue?: HarnessEnvironmentArtifact;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatedHarnessEnvironmentArtifactSchema: Schema<UpdatedHarnessEnvironmentArtifact> =
  s.object<UpdatedHarnessEnvironmentArtifact>(
    {
      optionalValue: s.optional(s.lazy(() => harnessEnvironmentArtifactSchema)),
    },
    { additionalProperties: s.json() },
  );
