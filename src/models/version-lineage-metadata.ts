import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { versionCreatedBySourceSchema, type VersionCreatedBySource } from "./version-created-by-source.js";

export type VersionLineageMetadata = {
  /**
   * A list of parent version identifiers. Regular commits have 0-1 parents. Merge commits have 2
   * parents: the target branch parent and the source branch parent. The first parent represents the
   * primary lineage.
   */
  parentVersionIds?: string[];
  /**
   * The branch name for this version. If not specified, inherits the parent's branch or defaults to
   * mainline.
   */
  branchName?: string;
  createdBy?: VersionCreatedBySource;
  /** A commit message describing the changes in this version. */
  commitMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const versionLineageMetadataSchema: Schema<VersionLineageMetadata> = s.object<VersionLineageMetadata>(
  {
    parentVersionIds: s.optional(s.array(s.string())),
    branchName: s.optional(s.string()),
    createdBy: s.optional(s.lazy(() => versionCreatedBySourceSchema)),
    commitMessage: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
