import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConfigurationBundleReference = {
  /** The Amazon Resource Name (ARN) of the configuration bundle. */
  bundleArn: string;
  /** The version of the configuration bundle. */
  bundleVersion: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configurationBundleReferenceSchema: Schema<ConfigurationBundleReference> =
  s.object<ConfigurationBundleReference>(
    {
      bundleArn: s.string(),
      bundleVersion: s.string(),
    },
    { additionalProperties: s.json() },
  );
