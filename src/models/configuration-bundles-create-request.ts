import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { componentConfigurationSchema, type ComponentConfiguration } from "./component-configuration.js";
import { versionCreatedBySourceSchema, type VersionCreatedBySource } from "./version-created-by-source.js";

export type ConfigurationBundlesCreateRequest = {
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If you don't specify this field, a value is randomly generated for you. If this token
   * matches a previous request, the service ignores the request, but doesn't return an error. For
   * more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /** The name for the configuration bundle. Names must be unique within your account. */
  bundleName: string;
  /** The description for the configuration bundle. */
  description?: string;
  /**
   * A map of component identifiers to their configurations. Each component represents a
   * configurable element within the bundle.
   */
  components: Record<string, ComponentConfiguration>;
  /** The branch name for version tracking. Defaults to mainline if not specified. */
  branchName?: string;
  /** A commit message describing the initial version of the configuration bundle. */
  commitMessage?: string;
  createdBy?: VersionCreatedBySource;
  /** Optional KMS key ARN for encrypting component configurations. */
  kmsKeyArn?: string;
  /**
   * A map of tag keys and values to assign to the configuration bundle. Tags enable you to
   * categorize your resources in different ways, for example, by purpose, owner, or environment.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configurationBundlesCreateRequestSchema: Schema<ConfigurationBundlesCreateRequest> =
  s.object<ConfigurationBundlesCreateRequest>(
    {
      clientToken: s.optional(s.string()),
      bundleName: s.string(),
      description: s.optional(s.string()),
      components: s.record(
        s.string(),
        s.lazy(() => componentConfigurationSchema),
      ),
      branchName: s.optional(s.string()),
      commitMessage: s.optional(s.string()),
      createdBy: s.optional(s.lazy(() => versionCreatedBySourceSchema)),
      kmsKeyArn: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
