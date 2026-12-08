import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { launchParametersSchema, type LaunchParameters } from "./launch-parameters.js";

/** Exactly one member is set. */
export type LaunchTemplateSource = {
  launchParameters?: LaunchParameters;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchTemplateSourceSchema: Schema<LaunchTemplateSource> = s.object<LaunchTemplateSource>(
  {
    launchParameters: s.optional(s.lazy(() => launchParametersSchema)),
  },
  { additionalProperties: s.json() },
);
