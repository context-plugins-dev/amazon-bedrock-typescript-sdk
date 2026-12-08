import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConfigurationBundleSummary = {
  /** The Amazon Resource Name (ARN) of the configuration bundle. */
  bundleArn: string;
  /** The unique identifier of the configuration bundle. */
  bundleId: string;
  /** The name of the configuration bundle. */
  bundleName: string;
  /** The description of the configuration bundle. */
  description?: string;
  /** The timestamp when the configuration bundle was created. */
  createdAt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configurationBundleSummarySchema: Schema<ConfigurationBundleSummary> =
  s.object<ConfigurationBundleSummary>(
    {
      bundleArn: s.string(),
      bundleId: s.string(),
      bundleName: s.string(),
      description: s.optional(s.string()),
      createdAt: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
