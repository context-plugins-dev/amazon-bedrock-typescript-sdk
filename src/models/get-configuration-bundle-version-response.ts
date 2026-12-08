import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { componentConfigurationSchema, type ComponentConfiguration } from "./component-configuration.js";
import { versionLineageMetadataSchema, type VersionLineageMetadata } from "./version-lineage-metadata.js";

export type GetConfigurationBundleVersionResponse = {
  /** The Amazon Resource Name (ARN) of the configuration bundle. */
  bundleArn: string;
  /** The unique identifier of the configuration bundle. */
  bundleId: string;
  /** The name of the configuration bundle. */
  bundleName: string;
  /** The description of the configuration bundle. */
  description?: string;
  /** The version identifier of this configuration bundle version. */
  versionId: string;
  /** A map of component identifiers to their configurations for this version. */
  components: Record<string, ComponentConfiguration>;
  lineageMetadata?: VersionLineageMetadata;
  /** The timestamp when the configuration bundle was created. */
  createdAt: string;
  /** The timestamp when this specific version was created. */
  versionCreatedAt: string;
  /** KMS key ARN used to encrypt component configurations, if CMK was provided. */
  kmsKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getConfigurationBundleVersionResponseSchema: Schema<GetConfigurationBundleVersionResponse> =
  s.object<GetConfigurationBundleVersionResponse>(
    {
      bundleArn: s.string(),
      bundleId: s.string(),
      bundleName: s.string(),
      description: s.optional(s.string()),
      versionId: s.string(),
      components: s.record(
        s.string(),
        s.lazy(() => componentConfigurationSchema),
      ),
      lineageMetadata: s.optional(s.lazy(() => versionLineageMetadataSchema)),
      createdAt: s.string(),
      versionCreatedAt: s.string(),
      kmsKeyArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
