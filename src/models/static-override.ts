import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StaticOverride = {
  /** The Amazon Resource Name (ARN) of the configuration bundle to apply. */
  bundleArn: string;
  /** The version of the configuration bundle to apply. */
  bundleVersion: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const staticOverrideSchema: Schema<StaticOverride> = s.object<StaticOverride>(
  {
    bundleArn: s.string(),
    bundleVersion: s.string(),
  },
  { additionalProperties: s.json() },
);
