import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { versionLineageMetadataSchema, type VersionLineageMetadata } from "./version-lineage-metadata.js";

export type ConfigurationBundleVersionSummary = {
  /** The Amazon Resource Name (ARN) of the configuration bundle. */
  bundleArn: string;
  /** The unique identifier of the configuration bundle. */
  bundleId: string;
  /** The version identifier of this configuration bundle version. */
  versionId: string;
  lineageMetadata?: VersionLineageMetadata;
  /** The timestamp when this version was created. */
  versionCreatedAt: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configurationBundleVersionSummarySchema: Schema<ConfigurationBundleVersionSummary> =
  s.object<ConfigurationBundleVersionSummary>(
    {
      bundleArn: s.string(),
      bundleId: s.string(),
      versionId: s.string(),
      lineageMetadata: s.optional(s.lazy(() => versionLineageMetadataSchema)),
      versionCreatedAt: s.string(),
    },
    { additionalProperties: s.json() },
  );
