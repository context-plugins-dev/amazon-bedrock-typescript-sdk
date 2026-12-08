import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { componentConfigurationSchema, type ComponentConfiguration } from "./component-configuration.js";
import { versionCreatedBySourceSchema, type VersionCreatedBySource } from "./version-created-by-source.js";

export type ConfigurationBundlesRequest = {
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If you don't specify this field, a value is randomly generated for you. If this token
   * matches a previous request, the service ignores the request, but doesn't return an error. For
   * more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /** The updated name for the configuration bundle. */
  bundleName?: string;
  /** The updated description for the configuration bundle. */
  description?: string;
  /** The updated component configurations. Creates a new version of the bundle. */
  components?: Record<string, ComponentConfiguration>;
  /**
   * A list of parent version identifiers for lineage tracking. Regular commits have a single
   * parent. Merge commits have two parents: the target branch parent and the source branch parent.
   * If the branch already exists, the first parent must be the latest version on that branch.
   */
  parentVersionIds: string[];
  /**
   * The branch name for this version. If not specified, inherits the parent's branch or defaults to
   * mainline.
   */
  branchName?: string;
  /** A commit message describing the changes in this version. */
  commitMessage: string;
  createdBy?: VersionCreatedBySource;
  /**
   * Optional KMS key ARN for encrypting component configurations. If provided, components will be
   * encrypted with this key. If the bundle already has a KMS key, this rotates to the new key.
   */
  kmsKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configurationBundlesRequestSchema: Schema<ConfigurationBundlesRequest> =
  s.object<ConfigurationBundlesRequest>(
    {
      clientToken: s.optional(s.string()),
      bundleName: s.optional(s.string()),
      description: s.optional(s.string()),
      components: s.optional(
        s.record(
          s.string(),
          s.lazy(() => componentConfigurationSchema),
        ),
      ),
      parentVersionIds: s.array(s.string()),
      branchName: s.optional(s.string()),
      commitMessage: s.string(),
      createdBy: s.optional(s.lazy(() => versionCreatedBySourceSchema)),
      kmsKeyArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
